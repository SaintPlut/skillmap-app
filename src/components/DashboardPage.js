import React from 'react';
import './DashboardPage.css';

const DashboardPage = ({ user, skillMaps, onOpenMap, onCreateMap, onEditMap }) => {
  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1>Мои карты навыков</h1>
          <div className="dashboard__user">Привет, {user.name}!</div>
        </div>
        <button className="btn btn-primary" onClick={onCreateMap}>
          + Создать карту
        </button>
      </header>

      <div className="dashboard__content">
        <div className="maps-grid">
          {skillMaps.map(map => (
            <div key={map.id} className="map-card">
              <div className="map-card__content">
                <h3 className="map-card__title">{map.title}</h3>
                <p className="map-card__description">{map.description}</p>
                <div className="map-card__meta">
                  <span>Создано: {new Date(map.createdAt).toLocaleDateString()}</span>
                  <span>Навыков: {map.nodes.length}</span>
                </div>
              </div>
              <div className="map-card__actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => onOpenMap(map)}
                >
                  Открыть
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => onEditMap(map)}
                >
                  Редактировать
                </button>
              </div>
            </div>
          ))}
        </div>

        {skillMaps.length === 0 && (
          <div className="dashboard__empty">
            <h2>У вас пока нет карт навыков</h2>
            <p>Создайте свою первую карту для отслеживания прогресса</p>
            <button className="btn btn-primary" onClick={onCreateMap}>
              Создать первую карту
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;