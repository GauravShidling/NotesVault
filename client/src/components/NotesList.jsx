import React from 'react';

const NotesList = ({ notes, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <h3>No notes found</h3>
        <p>Create your first note to get started!</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note._id} className="note-card">
            <div className="note-header">
              <h3 className="note-title">{note.title}</h3>
              <div className="note-actions">
                <button 
                  className="edit-btn"
                  onClick={() => onEdit(note)}
                  title="Edit note"
                >
                  ✏️
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => onDelete(note._id)}
                  title="Delete note"
                >
                  🗑️
                </button>
              </div>
            </div>
            
            <div className="note-content">
              <p>{note.content}</p>
            </div>
            
            <div className="note-tags">
              {note.tags && note.tags.map((tag, index) => (
                <span key={index} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="note-meta">
              <span className="note-date">
                {formatDate(note.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesList;
