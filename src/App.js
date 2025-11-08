import React, { useState, useEffect } from 'react';
import DashboardPage from './components/DashboardPage';
import SkillMapPage from './components/SkillMapPage';
import LoginPage from './components/LoginPage';
import SkillMapEditor from './components/SkillMapEditor';
import * as api from './api/skillMapApi';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentMap, setCurrentMap] = useState(null);
  const [user, setUser] = useState(null);
  const [skillMaps, setSkillMaps] = useState([]); // Начинаем с пустого массива, а не null
  const [loading, setLoading] = useState(false);

  // Загрузка карт при смене пользователя
  useEffect(() => {
    if (user && user.id) {
      loadUserSkillMaps();
    }
  }, [user]);

  const loadUserSkillMaps = async () => {
    setLoading(true);
    try {
      const maps = await api.getUserSkillMaps(user.id);
      console.log('Загруженные карты:', maps); // Для отладки
      setSkillMaps(maps || []); // Гарантируем, что это массив
    } catch (error) {
      console.error('Ошибка загрузки карт:', error);
      setSkillMaps([]); // В случае ошибки устанавливаем пустой массив
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (registerData) => {
  try {
    console.log('🔄 handleRegister called');
    console.log('📦 registerData:', registerData);
    console.log('📦 Type:', typeof registerData);
    console.log('📦 Is array:', Array.isArray(registerData));
    console.log('📦 Keys:', Object.keys(registerData));
    
    // Проверяем что данные корректны
    if (!registerData.name || !registerData.email || !registerData.password) {
      alert('Все поля обязательны для заполнения');
      return;
    }

    const result = await api.registerUser(registerData);
    console.log('✅ Register result:', result);
    
    if (result.user) {
      setUser(result.user);
      setCurrentPage('dashboard');
    } else {
      alert(result.error || 'Ошибка регистрации');
    }
  } catch (error) {
    console.error('❌ Register error:', error);
    alert(`Ошибка при регистрации: ${error.message}`);
  }
};

const handleLogin = async (loginData) => {
  try {
    console.log('🔄 handleLogin called');
    console.log('📦 loginData:', loginData);
    console.log('📦 Type:', typeof loginData);
    console.log('📦 Is array:', Array.isArray(loginData));
    console.log('📦 Keys:', Object.keys(loginData));
    
    if (!loginData.email || !loginData.password) {
      alert('Email и пароль обязательны для заполнения');
      return;
    }

    const result = await api.loginUser(loginData);
    console.log('✅ Login result:', result);
    
    if (result.user) {
      setUser(result.user);
      setCurrentPage('dashboard');
    } else {
      alert(result.error || 'Ошибка входа');
    }
  } catch (error) {
    console.error('❌ Login error:', error);
    alert(`Ошибка при входе: ${error.message}`);
  }
};

  const handleOpenMap = async (map) => {
  try {
    console.log('Открытие карты:', map); // Для отладки
    
    // Сначала используем данные из списка, если они есть
    if (map.nodes && Array.isArray(map.nodes)) {
      setCurrentMap(map);
      setCurrentPage('map');
      return;
    }

    // Если узлов нет, загружаем полные данные
    const fullMap = await api.getSkillMap(map.id);
    console.log('Загруженная карта:', fullMap); // Для отладки
    
    // Гарантируем, что nodes - это массив
    const safeMap = {
      ...fullMap,
      nodes: fullMap.nodes || []
    };
    
    setCurrentMap(safeMap);
    setCurrentPage('map');
  } catch (error) {
    console.error('Ошибка загрузки карты:', error);
    
    // Показываем карту даже с ошибкой, но с пустыми узлами
    const safeMap = {
      ...map,
      nodes: []
    };
    setCurrentMap(safeMap);
    setCurrentPage('map');
    
    alert('Ошибка при загрузке деталей карты, но карта открыта');
  }
};

  const handleCreateMap = () => {
    setCurrentMap(null);
    setCurrentPage('editor');
  };

  const handleEditMap = (map) => {
    setCurrentMap(map);
    setCurrentPage('editor');
  };

  const handleSaveMap = async (mapData) => {
  try {
    console.log('Сохранение карты:', mapData);
    console.log('Текущий пользователь ID:', user?.id);
    
    let savedMap;
    if (currentMap) {
      // Редактирование существующей карты
      console.log('Редактирование карты ID:', currentMap.id);
      savedMap = await api.updateSkillMap(currentMap.id, mapData);
      setSkillMaps(prevMaps => 
        prevMaps.map(map => 
          map.id === currentMap.id ? { ...map, ...savedMap } : map
        )
      );
    } else {
      // Создание новой карты
      console.log('Создание новой карты для пользователя:', user.id);
      savedMap = await api.createSkillMap(mapData, user.id);
      console.log('Создана карта:', savedMap);
      setSkillMaps(prevMaps => [...prevMaps, savedMap]);
    }
    
    setCurrentPage('dashboard');
  } catch (error) {
    console.error('Ошибка сохранения карты:', error);
    alert(`Ошибка при сохранении карты: ${error.message}`);
  }
};

  const handleUpdateNodeProgress = async (nodeId, progress) => {
    try {
      await api.updateNodeProgress(nodeId, progress);
      // Обновляем локальное состояние
      if (currentMap) {
        const updatedMap = { ...currentMap };
        const nodeIndex = updatedMap.nodes.findIndex(node => node.id === nodeId);
        if (nodeIndex !== -1) {
          updatedMap.nodes[nodeIndex].progress = progress;
          setCurrentMap(updatedMap);
        }
      }
    } catch (error) {
      console.error('Ошибка обновления прогресса:', error);
    }
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setCurrentMap(null);
  };

  const handleLogout = () => {
    setUser(null);
    setSkillMaps([]);
    setCurrentPage('login');
  };

  return (
    <div className="app">
      {currentPage === 'login' && (
        <LoginPage 
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}
      
      {currentPage === 'dashboard' && user && (
        <DashboardPage 
          user={user}
          skillMaps={skillMaps}
          loading={loading}
          onOpenMap={handleOpenMap}
          onCreateMap={handleCreateMap}
          onEditMap={handleEditMap}
          onLogout={handleLogout}
          onRefresh={loadUserSkillMaps}
        />
      )}
      
      {currentPage === 'map' && currentMap && (
        <SkillMapPage 
          map={currentMap}
          onBack={handleBackToDashboard}
          onEdit={() => handleEditMap(currentMap)}
          onUpdateNodeProgress={handleUpdateNodeProgress}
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