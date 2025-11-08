import React from 'react';
import SkillTreeNode from './SkillTreeNode';
import './SkillMapPage.css';

const SkillMapPage = ({ map, onBack, onEdit, onUpdateNodeProgress }) => {
  // Гарантируем, что nodes - это массив
  const nodes = map?.nodes || [];
  const rootNodes = nodes.filter(node => node.parentId === null);

  // Расчет статистики с защитой от null
  const totalNodes = nodes.length;
  const averageProgress = totalNodes > 0 
    ? Math.round(nodes.reduce((sum, node) => sum + (node.progress || 0), 0) / totalNodes)
    : 0;

  return (
    <div className="skill-map">
      <header className="skill-map__header">
        <button className="skill-map__back-btn" onClick={onBack}>
          ← Назад к списку
        </button>
        <div className="skill-map__title">
          <h1>{map?.title || 'Без названия'}</h1>
          <p>{map?.description || 'Описание отсутствует'}</p>
        </div>
        <button className="btn btn-outline" onClick={onEdit}>
          Редактировать
        </button>
      </header>

      <div className="skill-map__content">
        <div className="skill-map__tree">
          {rootNodes.length > 0 ? (
            rootNodes.map(node => (
              <SkillTreeNode
                key={node.id}
                node={node}
                allNodes={nodes}
                onUpdateProgress={onUpdateNodeProgress}
              />
            ))
          ) : (
            <div className="empty-tree">
              <h3>В этой карте пока нет навыков</h3>
              <p>Добавьте навыки через редактор карты</p>
              <button className="btn btn-primary" onClick={onEdit}>
                Добавить навыки
              </button>
            </div>
          )}
        </div>

        <div className="skill-map__stats">
          <h3>Статистика карты</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-card__value">{totalNodes}</span>
              <span className="stat-card__label">Всего навыков</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{averageProgress}%</span>
              <span className="stat-card__label">Общий прогресс</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">
                {nodes.filter(node => (node.progress || 0) >= 100).length}
              </span>
              <span className="stat-card__label">Завершено</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillMapPage;