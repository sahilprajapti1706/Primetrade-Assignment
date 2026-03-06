const Note = require('../models/Note');
const User = require('../models/User');
const { redisClient } = require('../services/redisService');

const getNotes = async (req, res) => {
    const start = Date.now();
    try {
        const cacheKey = req.user.role === 'admin' ? 'notes:all' : `notes:user:${req.user.id}`;

        // Check cache
        if (redisClient.isOpen) {
            const cachedNotes = await redisClient.get(cacheKey);
            if (cachedNotes) {
                console.log(`[CACHE HIT] ${cacheKey} - ${Date.now() - start}ms`);
                return res.json(JSON.parse(cachedNotes));
            }
        }

        console.log(`[CACHE MISS] Fetching from DB for ${cacheKey}...`);
        let notes;
        if (req.user.role === 'admin') {
            notes = await Note.findAll({
                include: [{ model: User, attributes: ['username'] }],
                order: [['createdAt', 'DESC']]
            });
        } else {
            notes = await Note.findAll({
                where: { userId: req.user.id },
                order: [['createdAt', 'DESC']]
            });
        }

        // Set cache (1 hour)
        if (redisClient.isOpen) {
            await redisClient.setEx(cacheKey, 3600, JSON.stringify(notes));
            console.log(`[CACHE SET] ${cacheKey}`);
        }

        console.log(`[DB SUCCESS] ${cacheKey} - ${Date.now() - start}ms`);
        res.json(notes);
    } catch (error) {
        console.error(`[ERROR] getNotes:`, error.message);
        res.status(500).json({ message: error.message });
    }
};

const getNoteById = async (req, res) => {
    const start = Date.now();
    try {
        const cacheKey = `note:${req.params.id}`;

        // Check cache
        if (redisClient.isOpen) {
            const cachedNote = await redisClient.get(cacheKey);
            if (cachedNote) {
                const note = JSON.parse(cachedNote);
                if (req.user.role !== 'admin' && note.userId !== req.user.id) {
                    return res.status(403).json({ message: 'Not authorized' });
                }
                console.log(`[CACHE HIT] ${cacheKey} - ${Date.now() - start}ms`);
                return res.json(note);
            }
        }

        console.log(`[CACHE MISS] Fetching from DB for ${cacheKey}...`);
        const note = await Note.findByPk(req.params.id, {
            include: [{ model: User, attributes: ['username'] }]
        });

        if (note) {
            if (req.user.role !== 'admin' && note.userId !== req.user.id) {
                return res.status(403).json({ message: 'Not authorized' });
            }

            // Set cache
            if (redisClient.isOpen) {
                await redisClient.setEx(cacheKey, 3600, JSON.stringify(note));
                console.log(`[CACHE SET] ${cacheKey}`);
            }

            console.log(`[DB SUCCESS] ${cacheKey} - ${Date.now() - start}ms`);
            res.json(note);
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        console.error(`[ERROR] getNoteById:`, error.message);
        res.status(500).json({ message: error.message });
    }
};

const createNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        const note = await Note.create({
            title,
            content,
            userId: req.user.id,
        });

        // Invalidate list caches
        if (redisClient.isOpen) {
            await Promise.all([
                redisClient.del('notes:all'),
                redisClient.del(`notes:user:${req.user.id}`)
            ]);
        }

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (note) {
            if (req.user.role !== 'admin' && note.userId !== req.user.id) {
                return res.status(403).json({ message: 'Not authorized' });
            }

            note.title = req.body.title || note.title;
            note.content = req.body.content || note.content;

            const updatedNote = await note.save();

            // Invalidate caches
            if (redisClient.isOpen) {
                await Promise.all([
                    redisClient.del('notes:all'),
                    redisClient.del(`notes:user:${note.userId}`),
                    redisClient.del(`note:${req.params.id}`)
                ]);
            }

            res.json(updatedNote);
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (note) {
            if (req.user.role !== 'admin' && note.userId !== req.user.id) {
                return res.status(403).json({ message: 'Not authorized' });
            }

            const noteUserId = note.userId;
            await note.destroy();

            // Invalidate caches
            if (redisClient.isOpen) {
                await Promise.all([
                    redisClient.del('notes:all'),
                    redisClient.del(`notes:user:${noteUserId}`),
                    redisClient.del(`note:${req.params.id}`)
                ]);
            }

            res.json({ message: 'Note removed' });
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getNotes, getNoteById, createNote, updateNote, deleteNote };
