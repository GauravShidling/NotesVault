import { useState, useEffect } from 'react';
import './App.css';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import TagCloud from './components/TagCloud';
import SearchBar from './components/SearchBar';

function App() {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  // Fetch notes from API
  const fetchNotes = async (tag = '') => {
    try {
      const url = tag ? `http://localhost:3001/api/notes?tag=${tag}` : 'http://localhost:3001/api/notes';
      console.log('Fetching notes from:', url);
      const response = await fetch(url);
      const data = await response.json();
      console.log('Fetched notes data:', data);
      setNotes(data.data || data); // Handle both old and new API format
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  // Fetch tags from API
  const fetchTags = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/notes/tags');
      const data = await response.json();
      const next = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
      setTags(next);
    } catch (error) {
      console.error('Error fetching tags:', error);
      setTags([]);
    }
  };

  // Create new note
  const createNote = async (noteData) => {
    try {
      console.log('Creating note with data:', noteData);
      const response = await fetch('http://localhost:3001/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(noteData),
        mode: 'cors',
      });
      
      const result = await response.json();
      console.log('API response:', result);
      
      if (response.ok) {
        fetchNotes(selectedTag);
        fetchTags();
        setShowEditor(false);
        setEditingNote(null);
      } else {
        console.error('Error creating note:', result);
        alert('Error creating note: ' + (result.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error creating note:', error);
      alert('Error creating note: ' + error.message);
    }
  };

  // Update note
  const updateNote = async (id, noteData) => {
    try {
      console.log('Updating note', id, 'with data:', noteData);
      const response = await fetch(`http://localhost:3001/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(noteData),
      });
      const result = await response.json().catch(() => null);
      console.log('Update API response:', result);
      if (response.ok) {
        await fetchNotes(selectedTag);
        await fetchTags();
        setShowEditor(false);
        setEditingNote(null);
      } else {
        console.error('Error updating note:', result);
        alert('Error updating note: ' + (result?.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error updating note:', error);
      alert('Error updating note: ' + error.message);
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/api/notes/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        fetchNotes(selectedTag);
        fetchTags();
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  // Filter notes by search query
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Handle tag filter
  const handleTagFilter = (tag) => {
    setSelectedTag(tag);
    fetchNotes(tag);
  };

  // Handle edit note
  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowEditor(true);
  };

  // Handle new note
  const handleNewNote = () => {
    setEditingNote(null);
    setShowEditor(true);
  };

  // Load initial data
  useEffect(() => {
    fetchNotes();
    fetchTags();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="brand">
            <h1>📝 NotesVault</h1>
            <span className="tagline">Your personal notes with smart tagging</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="sidebar">
          <SearchBar 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          
          <TagCloud 
            tags={tags}
            selectedTag={selectedTag}
            onTagClick={handleTagFilter}
          />
          
          <button 
            className="new-note-btn"
            onClick={handleNewNote}
          >
            + New Note
          </button>
        </div>

        <div className="content">
          {showEditor ? (
            <NoteEditor
              note={editingNote}
              onSave={editingNote ? updateNote : createNote}
              onCancel={() => {
                setShowEditor(false);
                setEditingNote(null);
              }}
              availableTags={tags}
            />
          ) : (
            <NotesList
              notes={filteredNotes}
              onEdit={handleEditNote}
              onDelete={deleteNote}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;