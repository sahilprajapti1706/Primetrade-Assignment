import React from 'react';
import { Edit2, Trash2, User, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NoteCard = ({ note, onEdit, onDelete, isAdmin }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4 }}
            className="glass-card group flex h-full flex-col p-5 transition-all duration-300 hover:shadow-xl"
        >
            <div className="mb-4 flex items-start justify-between">
                <h3 className="line-clamp-1 text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                    {note.title}
                </h3>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                        onClick={() => onEdit(note)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
                        title="Edit note"
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        onClick={() => onDelete(note.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        title="Delete note"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            <p className="line-clamp-4 flex-grow text-sm leading-relaxed text-slate-600">
                {note.content}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-1.5">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                        <User size={12} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                        {note.User?.username || 'You'}
                    </span>
                    {/* {isAdmin && note.userId !== 'CurrentUserIDPlaceholder' && (
                        <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-600 uppercase">
                            Foreign
                        </span>
                    )} */}
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-tight">
                    <Calendar size={12} />
                    {new Date(note.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </div>
            </div>
        </motion.div>
    );
};

export default NoteCard;
