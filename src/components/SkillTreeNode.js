import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import './SkillTreeNode.css';

const SkillTreeNode = ({ node, allNodes = [], level = 0, onUpdateProgress }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  // Гарантируем, что allNodes - это массив
  const nodes = Array.isArray(allNodes) ? allNodes : [];
  const children = nodes.filter(n => n.parentId === node.id);
  const hasChildren = children.length > 0;

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  const handleProgressChange = (newProgress) => {
    if (onUpdateProgress && node.id) {
      onUpdateProgress(node.id, newProgress);
    }
  };

  return (
    <div className="skill-tree-node" style={{ marginLeft: level * 20 }}>
      <div className={`skill-tree-node__header ${hasChildren ? 'has-children' : ''}`} onClick={handleToggle}>
        <div className="skill-tree-node__info">
          <span className="skill-tree-node__toggle">
            {hasChildren && (isExpanded ? '▼' : '►')}
          </span>
          <span className="skill-tree-node__title">{node.title || 'Без названия'}</span>
          {!hasChildren && <span className="skill-tree-node__spacer"></span>}
        </div>
        <ProgressBar 
          progress={node.progress || 0} 
          size="small"
          onChange={handleProgressChange}
        />
      </div>
      
      {node.description && (
        <div className="skill-tree-node__description">
          {node.description}
        </div>
      )}

      {isExpanded && hasChildren && (
        <div className="skill-tree-node__children">
          {children.map(child => (
            <SkillTreeNode
              key={child.id}
              node={child}
              allNodes={nodes}
              level={level + 1}
              onUpdateProgress={onUpdateProgress}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillTreeNode;