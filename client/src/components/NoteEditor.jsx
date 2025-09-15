import React, { useState, useEffect, useMemo } from 'react';

const NoteEditor = ({ note, onSave, onCancel, availableTags = [] }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setTags(note.tags || []);
    } else {
      setTitle('');
      setContent('');
      setTags([]);
    }
  }, [note]);

  const normalizedAvailable = useMemo(() => {
    const arr = Array.isArray(availableTags) ? availableTags : [];
    return Array.from(new Set(arr.map(t => String(t).toLowerCase())));
  }, [availableTags]);

  const suggestions = useMemo(() => {
    const q = tagInput.trim().toLowerCase();
    const selected = new Set(tags.map(t => t.toLowerCase()));
    return normalizedAvailable
      .filter(t => !selected.has(t))
      .filter(t => (q ? t.includes(q) : true))
      .slice(0, 8);
  }, [normalizedAvailable, tags, tagInput]);

  const handleAddTag = (e) => {
    e.preventDefault();
    const newTag = tagInput.trim().toLowerCase();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setTagInput('');
    }
  };

  const handlePickSuggestion = (t) => {
    if (!tags.includes(t)) {
      setTags(prev => [...prev, t]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      tags: tags
    };

    if (note) {
      onSave(note._id, noteData);
    } else {
      onSave(noteData);
    }
  };

  return (
    <div className="note-editor">
      <div className="editor-header">
        <h2>{note ? 'Edit Note' : 'New Note'}</h2>
        <button className="cancel-btn" onClick={onCancel}>
          ✕
        </button>
      </div>

      <form onSubmit={handleSave} className="editor-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note content..."
            rows="10"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags</label>
          <div className="tags-input">
            <div className="tags-list">
              {tags.map((tag, index) => (
                <span key={index} className="tag">
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="remove-tag"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="add-tag-form">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add a tag..."
                className="tag-input"
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag(e)}
              />
              <button type="button" onClick={handleAddTag} className="add-tag-btn">
                Add
              </button>
            </div>
            {suggestions.length > 0 && (
              <div className="tags-suggestions" role="listbox">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="tag-filter"
                    onClick={() => handlePickSuggestion(s)}
                    aria-label={`Use tag ${s}`}
                  >
                    #{s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
          <button type="submit" className="save-btn">
            {note ? 'Update Note' : 'Create Note'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteEditor;
