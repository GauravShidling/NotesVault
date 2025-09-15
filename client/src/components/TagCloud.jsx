import React from 'react';

const TagCloud = ({ tags, selectedTag, onTagClick }) => {
  if (tags.length === 0) {
    return (
      <div className="tag-cloud">
        <h3>Tags</h3>
        <p className="no-tags">No tags yet</p>
      </div>
    );
  }

  return (
    <div className="tag-cloud">
      <h3>Tags</h3>
      <div className="tags-container">
        <button
          className={`tag-filter ${selectedTag === '' ? 'active' : ''}`}
          onClick={() => onTagClick('')}
        >
          All Notes
        </button>
        {tags.map((tag, index) => (
          <button
            key={index}
            className={`tag-filter ${selectedTag === tag ? 'active' : ''}`}
            onClick={() => onTagClick(tag)}
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TagCloud;
