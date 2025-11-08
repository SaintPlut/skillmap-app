const API_BASE_URL = 'http://localhost:8080/api';

// САМАЯ ПРОСТАЯ РЕГИСТРАЦИЯ
export const registerUser = async (userData) => {
  try {
    console.log('🔍 RAW userData:', userData);
    console.log('🔍 Type:', typeof userData);
    console.log('🔍 Is array:', Array.isArray(userData));
    
    // ГАРАНТИРУЕМ что это объект
    if (typeof userData !== 'object' || Array.isArray(userData)) {
      console.error('❌ userData is not object! Converting...', userData);
      userData = {
        name: '',
        email: '', 
        password: ''
      };
    }
    
    // СОЗДАЕМ ДАННЫЕ ВРУЧНУЮ
    const requestData = {
      name: String(userData.name || ''),
      email: String(userData.email || ''),
      password: String(userData.password || '')
    };
    
    console.log('📤 Sending requestData:', requestData);
    console.log('📤 JSON string:', JSON.stringify(requestData));
    
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }

    const result = await response.json();
    console.log('✅ Register success:', result);
    return result;

  } catch (error) {
    console.error('❌ Register error:', error);
    throw error;
  }
};

// САМАЯ ПРОСТАЯ АВТОРИЗАЦИЯ
export const loginUser = async (credentials) => {
  try {
    console.log('🔍 RAW credentials:', credentials);
    console.log('🔍 Type:', typeof credentials);
    console.log('🔍 Is array:', Array.isArray(credentials));
    
    // ГАРАНТИРУЕМ что это объект
    if (typeof credentials !== 'object' || Array.isArray(credentials)) {
      console.error('❌ credentials is not object! Converting...', credentials);
      credentials = {
        email: '',
        password: ''
      };
    }
    
    const requestData = {
      email: String(credentials.email || ''),
      password: String(credentials.password || '')
    };
    
    console.log('📤 Sending requestData:', requestData);
    console.log('📤 JSON string:', JSON.stringify(requestData));
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }

    const result = await response.json();
    console.log('✅ Login success:', result);
    return result;

  } catch (error) {
    console.error('❌ Login error:', error);
    throw error;
  }
};

// ПРОСТЫЕ ФУНКЦИИ ДЛЯ КАРТ
export const getUserSkillMaps = async (userId) => {
  try {
    console.log('🗺 Getting skill maps for user:', userId);
    
    const response = await fetch(`${API_BASE_URL}/maps`, {
      method: 'GET',
      headers: {
        'User-ID': userId.toString(),
        'Content-Type': 'application/json',
      },
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Skill maps:', result);
    return result;

  } catch (error) {
    console.error('❌ Get skill maps error:', error);
    return []; // Возвращаем пустой массив при ошибке
  }
};

export const getSkillMap = async (mapId) => {
  try {
    console.log('🗺 Getting skill map:', mapId);
    
    const response = await fetch(`${API_BASE_URL}/maps/${mapId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Skill map:', result);
    return result;

  } catch (error) {
    console.error('❌ Get skill map error:', error);
    return { id: mapId, title: 'Demo Map', nodes: [] }; // Демо-данные при ошибке
  }
};

export const createSkillMap = async (mapData, userId) => {
  try {
    console.log('🗺 Creating skill map for user:', userId);
    
    const requestData = {
      title: mapData.title || 'Новая карта',
      description: mapData.description || 'Описание карты'
    };
    
    const response = await fetch(`${API_BASE_URL}/maps`, {
      method: 'POST',
      headers: {
        'User-ID': userId.toString(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Created skill map:', result);
    return result;

  } catch (error) {
    console.error('❌ Create skill map error:', error);
    // Возвращаем демо-карту при ошибке
    return { 
      id: Date.now(), 
      title: mapData.title || 'Новая карта',
      description: mapData.description || '',
      nodes: [] 
    };
  }
};

export const updateSkillMap = async (mapId, mapData) => {
  try {
    console.log('🗺 Updating skill map:', mapId);
    
    const requestData = {
      title: mapData.title,
      description: mapData.description
    };
    
    const response = await fetch(`${API_BASE_URL}/maps/${mapId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Updated skill map:', result);
    return result;

  } catch (error) {
    console.error('❌ Update skill map error:', error);
    // Возвращаем обновленные данные при ошибке
    return { 
      id: mapId, 
      title: mapData.title,
      description: mapData.description
    };
  }
};

export const updateNodeProgress = async (nodeId, progress) => {
  try {
    console.log('📊 Updating node progress:', nodeId, progress);
    
    const requestData = { progress };
    
    const response = await fetch(`${API_BASE_URL}/nodes/${nodeId}/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Updated node progress:', result);
    return result;

  } catch (error) {
    console.error('❌ Update node progress error:', error);
    // Возвращаем успех при ошибке (для демо)
    return { success: true };
  }
};

// ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ (пока заглушки)
export const deleteSkillMap = async (mapId) => {
  return { success: true };
};

export const addSkillNode = async (mapId, nodeData) => {
  return { id: Date.now(), ...nodeData };
};

export const deleteSkillNode = async (nodeId) => {
  return { success: true };
};

export const searchSkillMaps = async (query) => {
  return [];
};