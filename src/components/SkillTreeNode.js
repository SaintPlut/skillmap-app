import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import './SkillTreeNode.css';

const SkillTreeNode = ({ node, allNodes, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const children = allNodes.filter(n => n.parentId === node.id);
  const hasChildren = children.length > 0;

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="skill-tree-node" style={{ marginLeft: level * 20 }}>
      <div className="skill-tree-node__header" onClick={handleToggle}>
        <div className="skill-tree-node__info">
          <span className="skill-tree-node__toggle">
            {hasChildren && (isExpanded ? '▼' : '►')}
          </span>
          <span className="skill-tree-node__title">{node.title}</span>
          {!hasChildren && <span className="skill-tree-node__spacer"></span>}
        </div>
        <ProgressBar progress={node.progress} size="small" />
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
              allNodes={allNodes}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillTreeNode;