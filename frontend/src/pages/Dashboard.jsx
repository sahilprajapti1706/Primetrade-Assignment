import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import NoteForm from '../components/NoteForm';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Search, Filter, Plus, Grid, List as ListIcon } from 'lucide-react';

const Dashboard = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingNote, setEditingNote] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { user } = useAuth();

    const fetchNotes = async () => {
        try {
            const { data } = await api.get('/notes');
            setNotes(data);
        } catch (error) {
            toast.error('Failed to fetch notes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const handleCreate = async (noteData) => {
        try {
            await api.post('/notes', noteData);
            toast.success('Note captured');
            fetchNotes();
        } catch (error) {
            toast.error('Failed to save note');
        }
    };

    const handleUpdate = async (noteData) => {
        try {
            await api.put(`/notes/${editingNote.id}`, noteData);
            toast.success('Note updated');
            setEditingNote(null);
            fetchNotes();
        } catch (error) {
            toast.error('Update failed');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/notes/${id}`);
            toast.success('Note archived');
            fetchNotes();
        } catch (error) {
            toast.error('Deletion failed');
        }
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary-500" />
                <p className="mt-4 text-sm font-medium text-slate-500">Preparing your space...</p>
            </div>
        </div>
    );

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        {user.role === 'admin' ? 'Global Command Center' : 'My workspace'}
                    </h1>
                    <p className="mt-1 text-slate-500">
                        {user.role === 'admin' ? 'Monitoring all system-wide notes and activity' : 'Your private collection of thoughts and ideas'}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex">
                    <div className="relative col-span-2 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search notes..."
                            className="input-field !mb-0 !pl-10 !py-2"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
                <aside>
                    <NoteForm
                        onSubmit={editingNote ? handleUpdate : handleCreate}
                        initialData={editingNote}
                        onCancel={editingNote ? () => setEditingNote(null) : null}
                    />
                </aside>

                <section>
                    <div className="mb-6 flex items-center justify-between mt-2">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
                            {filteredNotes.length} {filteredNotes.length === 1 ? 'Note' : 'Notes'} Found
                        </h2>
                        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
                            <button className="rounded px-2 py-1 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 text-primary-600">
                                <Grid size={16} />
                            </button>
                            <button className="rounded px-2 py-1 text-slate-400 hover:text-slate-600 transition-colors">
                                <ListIcon size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <AnimatePresence mode="popLayout">
                            {filteredNotes.length > 0 ? (
                                filteredNotes.map(note => (
                                    <NoteCard
                                        key={note.id}
                                        note={note}
                                        onEdit={setEditingNote}
                                        onDelete={handleDelete}
                                        isAdmin={user.role === 'admin'}
                                    />
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="glass-card col-span-full flex h-64 flex-col items-center justify-center border-dashed p-8 text-center"
                                >
                                    <div className="mb-4 rounded-full bg-slate-50 p-4 text-slate-300">
                                        <Plus size={48} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">No notes found</h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {searchQuery ? "No results matching your current search" : "Start by creating your first note on the left"}
                                    </p>
                                    {searchQuery && (
                                        <button
                                            onClick={() => setSearchQuery('')}
                                            className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700"
                                        >
                                            Clear search
                                        </button>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
