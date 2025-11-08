import React, { useState } from 'react';
import DashboardPage from './components/DashboardPage';
import SkillMapPage from './components/SkillMapPage';
import LoginPage from './components/LoginPage';
import SkillMapEditor from './components/SkillMapEditor';
import mockData from './data/mockData.json';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentMap, setCurrentMap] = useState(null);
  const [user, setUser] = useState(null);
  const [skillMaps, setSkillMaps] = useState(mockData.skillMaps);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleOpenMap = (map) => {
    setCurrentMap(map);
    setCurrentPage('map');
  };

  const handleCreateMap = () => {
    setCurrentMap(null);
    setCurrentPage('editor');
  };

  const handleEditMap = (map) => {
    setCurrentMap(map);
    setCurrentPage('editor');
  };

  const handleSaveMap = (mapData) => {
    if (currentMap) {
      // Редактирование существующей карты
      setSkillMaps(skillMaps.map(map => 
        map.id === currentMap.id ? { ...map, ...mapData } : map
      ));
    } else {
      // Создание новой карты
      const newMap = {
        id: Date.now(),
        ...mapData,
        createdAt: new Date().toISOString()
      };
      setSkillMaps([...skillMaps, newMap]);
    }
    setCurrentPage('dashboard');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setCurrentMap(null);
  };

  return (
    <div className="app">
      {currentPage === 'login' && (
        <LoginPage 
          onLogin={handleLogin}
          onSwitchToRegister={() => console.log('Switch to register')}
        />
      )}
      
      {currentPage === 'dashboard' && user && (
        <DashboardPage 
          user={user}
          skillMaps={skillMaps}
          onOpenMap={handleOpenMap}
          onCreateMap={handleCreateMap}
          onEditMap={handleEditMap}
        />
      )}
      
      {currentPage === 'map' && currentMap && (
        <SkillMapPage 
          map={currentMap}
          onBack={handleBackToDashboard}
          onEdit={() => handleEditMap(currentMap)}
        />
      )}

      {currentPage === 'editor' && (
        <SkillMapEditor 
          map={currentMap}
          onSave={handleSaveMap}
          onCancel={handleBackToDashboard}
        />
      )}
    </div>
  );
}

export default App;