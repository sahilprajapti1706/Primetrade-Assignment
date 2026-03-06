import React, { useState, useEffect } from 'react';
import { Plus, Save, X, Type, AlignLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const NoteForm = ({ onSubmit, initialData, onCancel }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            setContent(initialData.content);
        } else {
            setTitle('');
            setContent('');
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, content });
        if (!initialData) {
            setTitle('');
            setContent('');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card sticky top-24 overflow-hidden p-6"
        >
            <div className="mb-6 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <div className="h-2 w-2 rounded-full bg-primary-500 animate-pulse"></div>
                    {initialData ? 'Edit Note' : 'Create New Note'}
                </h3>
                {initialData && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="mb-3 block text-[10px] font-bold uppercase tracking-widest text-slate-400">Note Title</label>
                    <div className="relative">
                        <Type className="absolute left-3 top-3 text-slate-300" size={16} />
                        <input
                            type="text"
                            placeholder="e.g. Project brainstorm"
                            className="input-field !pl-10 !py-3 font-medium"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-3 block text-[10px] font-bold uppercase tracking-widest text-slate-400">Content</label>
                    <div className="relative">
                        <div className="absolute left-3 top-3 text-slate-300">
                            <AlignLeft size={16} />
                        </div>
                        <textarea
                            placeholder="Start writing..."
                            rows="6"
                            className="input-field !pl-10 !py-3 resize-none scrollbar-hide"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <button type="submit" className="btn btn-primary flex-1 gap-2">
                        {initialData ? <><Save size={18} /> Update</> : <><Plus size={18} /> Create</>}
                    </button>

                    {initialData && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn btn-secondary flex-1"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {!initialData && (
                <div className="mt-8 rounded-xl bg-primary-50 p-4">
                    <p className="text-[11px] font-medium leading-relaxed text-primary-700">
                        <strong className="block mb-0.5">Pro Tip:</strong>
                        Use descriptive titles to find your notes faster later on. All notes are private by default.
                    </p>
                </div>
            )}
        </motion.div>
    );
};

export default NoteForm;
