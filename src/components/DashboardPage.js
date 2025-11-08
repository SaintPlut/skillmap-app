import React from 'react';
import './DashboardPage.css';

const DashboardPage = ({ 
  user, 
  skillMaps = [], // Значение по умолчанию - пустой массив
  loading, 
  onOpenMap, 
  onCreateMap, 
  onEditMap, 
  onLogout,
  onRefresh 
}) => {
  // Гарантируем, что skillMaps - это массив
  const maps = Array.isArray(skillMaps) ? skillMaps : [];

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">
          <h2>Загрузка карт...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1>Мои карты навыков</h1>
          <div className="dashboard__user">
            Привет, {user?.name}! 
            <button className="logout-btn" onClick={onLogout}>
              Выйти
            </button>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={onRefresh}>
            Обновить
          </button>
          <button className="btn btn-primary" onClick={onCreateMap}>
            + Создать карту
          </button>
        </div>
      </header>

      <div className="dashboard__content">
        <div className="maps-grid">
          {maps.map(map => (
            <div key={map.id} className="map-card">
              <div className="map-card__content">
                <h3 className="map-card__title">{map.title || 'Без названия'}</h3>
                <p className="map-card__description">
                  {map.description || 'Описание отсутствует'}
                </p>
                <div className="map-card__meta">
                  <span>Навыков: {map.nodeCount || 0}</span>
                  <span>Прогресс: {map.totalProgress || 0}%</span>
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

        {maps.length === 0 && (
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