import React, { useState, useEffect } from 'react';
import { db } from '../db/database';
import { StickyNote, Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });

  const loadNotes = async () => {
    const all = await db.notes.toArray();
    setNotes(all.reverse());
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.title.trim() && !newNote.content.trim()) return;
    
    // Elegir un color pastel aleatorio para la nota
    const colors = ['#fef08a', '#bbf7d0', '#bfdbfe', '#fbcfe8', '#e9d5ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    await db.notes.add({
      title: newNote.title,
      content: newNote.content,
      date: format(new Date(), "yyyy-MM-dd HH:mm"),
      color: randomColor
    });

    setNewNote({ title: '', content: '' });
    loadNotes();
  };

  const deleteNote = async (id) => {
    await db.notes.delete(id);
    loadNotes();
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--accent-color)] flex items-center gap-2">
          <StickyNote /> Tablón de Notas
        </h1>
        <p className="text-[var(--text-secondary)]">Tus apuntes y recordatorios rápidos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1 items-start content-start">
        {/* Formulario de Nueva Nota */}
        <div className="glass-card p-4 h-full min-h-[250px] flex flex-col">
          <h3 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
            <Plus size={18} /> Nueva Nota
          </h3>
          <form onSubmit={handleAddNote} className="flex flex-col flex-1 gap-3">
            <input 
              type="text" 
              placeholder="Título" 
              className="input-field bg-[var(--bg-secondary)] border-none"
              value={newNote.title}
              onChange={e => setNewNote({...newNote, title: e.target.value})}
            />
            <textarea 
              placeholder="Escribe tu recordatorio..."
              className="input-field bg-[var(--bg-secondary)] border-none flex-1 resize-none h-fit min-h-[100px]"
              value={newNote.content}
              onChange={e => setNewNote({...newNote, content: e.target.value})}
            />
            <button type="submit" className="btn-primary mt-auto text-sm py-2">Fijar Nota</button>
          </form>
        </div>

        {/* Lista de Notas */}
        {notes.map(note => (
          <div 
            key={note.id} 
            className="p-5 rounded-xl shadow-md min-h-[250px] flex flex-col relative group transform transition-all hover:scale-105 hover:shadow-lg hover:-rotate-1"
            style={{ backgroundColor: note.color, color: '#1f2937' }}
          >
            <button 
              onClick={() => deleteNote(note.id)}
              className="absolute top-3 right-3 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white/50 p-1 rounded-md hover:bg-white"
            >
              <Trash2 size={16} />
            </button>
            <h3 className="font-bold text-lg pr-6 mb-2">{note.title}</h3>
            <p className="whitespace-pre-wrap text-sm leading-relaxed flex-1 overflow-y-auto">{note.content}</p>
            <span className="text-xs font-medium opacity-50 mt-4 block text-right">
               {note.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
