import React from 'react';
import SkillTreeNode from './SkillTreeNode';
import './SkillMapPage.css';

const SkillMapPage = ({ map, onBack }) => {
  const rootNodes = map.nodes.filter(node => node.parentId === null);

  return (
    <div className="skill-map">
      <header className="skill-map__header">
        <button className="skill-map__back-btn" onClick={onBack}>
          ← Назад к списку
        </button>
        <div className="skill-map__title">
          <h1>{map.title}</h1>
          <p>{map.description}</p>
        </div>
      </header>

      <div className="skill-map__content">
        <div className="skill-map__tree">
          {rootNodes.map(node => (
            <SkillTreeNode
              key={node.id}
              node={node}
              allNodes={map.nodes}
            />
          ))}
        </div>

        <div className="skill-map__stats">
          <h3>Статистика карты</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-card__value">{map.nodes.length}</span>
              <span className="stat-card__label">Всего навыков</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">
                {Math.round(map.nodes.reduce((sum, node) => sum + node.progress, 0) / map.nodes.length)}%
              </span>
              <span className="stat-card__label">Общий прогресс</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillMapPage;