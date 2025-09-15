import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="search-bar">
      <h3>Search</h3>
      <div className="search-input-container">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes, tags, or content..."
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>
    </div>
  );
};

export default SearchBar;
