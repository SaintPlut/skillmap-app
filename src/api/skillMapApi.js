// Mock API functions для SkillMap

const API_BASE_URL = '/api';

// Имитация задержки сети
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 1. Регистрация пользователя
export const registerUser = async (userData) => {
  await delay(500);
  return {
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    token: 'mock-jwt-token'
  };
};

// 2. Вход пользователя
export const loginUser = async (credentials) => {
  await delay(500);
  return {
    id: 1,
    name: 'Алексей Петров',
    email: credentials.email,
    token: 'mock-jwt-token'
  };
};

// 3. Получить все карты пользователя
export const getUserSkillMaps = async (userId) => {
  await delay(300);
  // В реальном приложении здесь был бы запрос к бэкенду
  const mockData = await import('../data/mockData.json');
  return mockData.skillMaps;
};

// 4. Получить конкретную карту
export const getSkillMap = async (mapId) => {
  await delay(200);
  const mockData = await import('../data/mockData.json');
  return mockData.skillMaps.find(map => map.id === mapId);
};

// 5. Создать новую карту
export const createSkillMap = async (mapData) => {
  await delay(400);
  return {
    id: Date.now(),
    ...mapData,
    createdAt: new Date().toISOString(),
    nodes: mapData.nodes || []
  };
};

// 6. Обновить карту
export const updateSkillMap = async (mapId, mapData) => {
  await delay(400);
  return {
    id: mapId,
    ...mapData,
    updatedAt: new Date().toISOString()
  };
};

// 7. Удалить карту
export const deleteSkillMap = async (mapId) => {
  await delay(300);
  return { success: true, message: 'Карта удалена' };
};

// 8. Добавить узел навыка
export const addSkillNode = async (mapId, nodeData) => {
  await delay(300);
  return {
    id: Date.now(),
    ...nodeData,
    progress: 0,
    children: []
  };
};

// 9. Обновить прогресс узла
export const updateNodeProgress = async (nodeId, progress) => {
  await delay(200);
  return {
    id: nodeId,
    progress,
    updatedAt: new Date().toISOString()
  };
};

// 10. Удалить узел
export const deleteSkillNode = async (nodeId) => {
  await delay(200);
  return { success: true, message: 'Узел удален' };
};

// 11. Поиск карт по названию
export const searchSkillMaps = async (query) => {
  await delay(300);
  const mockData = await import('../data/mockData.json');
  return mockData.skillMaps.filter(map => 
    map.title.toLowerCase().includes(query.toLowerCase())
  );
};

// 12. Получить статистику пользователя
export const getUserStats = async (userId) => {
  await delay(400);
  return {
    totalMaps: 3,
    totalNodes: 25,
    averageProgress: 65,
    completedNodes: 8
  };
};

export default {
  registerUser,
  loginUser,
  getUserSkillMaps,
  getSkillMap,
  createSkillMap,
  updateSkillMap,
  deleteSkillMap,
  addSkillNode,
  updateNodeProgress,
  deleteSkillNode,
  searchSkillMaps,
  getUserStats
};