import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, size = 'medium' }) => {
  return (
    <div className={`progress-bar progress-bar--${size}`}>
      <div 
        className="progress-bar__fill"
        style={{ width: `${progress}%` }}
      ></div>
      <span className="progress-bar__text">{progress}%</span>
    </div>
  );
};

export default ProgressBar;