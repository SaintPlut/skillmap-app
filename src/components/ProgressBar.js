import React, { useState } from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, size = 'medium', onChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editProgress, setEditProgress] = useState(progress);

  const handleClick = () => {
    if (onChange) {
      setIsEditing(true);
      setEditProgress(progress);
    }
  };

  const handleSave = () => {
    if (onChange) {
      const newProgress = Math.max(0, Math.min(100, parseInt(editProgress) || 0));
      onChange(newProgress);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditProgress(progress);
    }
  };

  if (isEditing) {
    return (
      <div className={`progress-bar-editor progress-bar--${size}`}>
        <input
          type="number"
          min="0"
          max="100"
          value={editProgress}
          onChange={(e) => setEditProgress(e.target.value)}
          onKeyPress={handleKeyPress}
          onBlur={handleSave}
          autoFocus
          className="progress-input"
        />
        <span>%</span>
      </div>
    );
  }

  return (
    <div 
      className={`progress-bar progress-bar--${size} ${onChange ? 'editable' : ''}`}
      onClick={handleClick}
      title={onChange ? "Кликните для изменения" : ""}
    >
      <div 
        className="progress-bar__fill"
        style={{ width: `${progress}%` }}
      ></div>
      <span className="progress-bar__text">{progress}%</span>
    </div>
  );
};

export default ProgressBar;