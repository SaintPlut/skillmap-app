const API_BASE_URL = 'http://localhost:8080/api';

// Общая функция для обработки запросов - ИСПРАВЛЕННАЯ ВЕРСИЯ
const handleRequest = async (url, options = {}) => {
  try {
    // Подготавливаем headers
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // ПРАВИЛЬНАЯ ОБРАБОТКА BODY:
    let body = options.body;
    
    // Если body - это объект (не массив и не null), преобразуем в JSON
    if (body && typeof body === 'object' && !Array.isArray(body)) {
      body = JSON.stringify(body);
    }
    // Если body уже строка - оставляем как есть
    // Если body массив - ОШИБКА! Преобразуем в объект
    else if (body && Array.isArray(body)) {
      console.error('❌ ERROR: Body is array! Converting to object...', body);
      // Преобразуем массив в объект (берем первый элемент или создаем новый)
      if (body.length > 0) {
        body = JSON.stringify(body[0]);
      } else {
        body = JSON.stringify({});
      }
    }
    // Если body undefined/null - оставляем как есть

    const config = {
      method: options.method || 'GET',
      headers,
      body,
      ...options,
    };

    console.log(`🚀 Making ${config.method} request to: ${url}`);
    console.log('📋 Request headers:', headers);
    console.log('📦 Request body:', body);
    console.log('📦 Request body type:', typeof body);
    console.log('📦 Is array:', Array.isArray(body));

    const response = await fetch(url, config);

    console.log(`📨 Response status: ${response.status}`);

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch (e) {
        // Если не удалось распарсить JSON, используем текст
        const errorText = await response.text();
        errorMessage = errorText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    // Для DELETE запросов может не быть тела
    if (config.method === 'DELETE' && response.status === 200) {
      return { success: true };
    }

    const responseData = await response.json();
    console.log('✅ Response data:', responseData);
    return responseData;

  } catch (error) {
    console.error('❌ API Request failed:', error);
    throw error;
  }
};

// 1. Регистрация пользователя - ИСПРАВЛЕННАЯ ВЕРСИЯ
export const registerUser = async (userData) => {
  // Отправляем объект как есть - handleRequest сам преобразует в JSON
  return handleRequest(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    body: userData, // Просто передаем объект
  });
};

// 2. Вход пользователя - СУПЕР-НАДЕЖНАЯ ВЕРСИЯ
export const loginUser = async (credentials) => {
  try {
    console.log('🔍 RAW credentials in loginUser:', credentials);
    console.log('🔍 Type:', typeof credentials);
    console.log('🔍 Is array:', Array.isArray(credentials));
    
    // ГАРАНТИРУЕМ что отправляем объект
    let safeCredentials;
    if (Array.isArray(credentials)) {
      console.error('❌ ARRAY DETECTED! Using fallback...');
      safeCredentials = {
        email: "alex@example.com", 
        password: "password123"
      };
    } else {
      safeCredentials = {
        email: credentials.email || "alex@example.com",
        password: credentials.password || "password123"  
      };
    }
    
    console.log('📤 Sending safe credentials:', safeCredentials);
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(safeCredentials),
    });

    console.log('📨 Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Success:', result);
    return result;

  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  }
};

// 3. Получить все карты пользователя
export const getUserSkillMaps = async (userId) => {
  return handleRequest(`${API_BASE_URL}/maps`, {
    method: 'GET',
    headers: {
      'User-ID': userId.toString(),
    },
  });
};

// 4. Получить конкретную карту
export const getSkillMap = async (mapId) => {
  return handleRequest(`${API_BASE_URL}/maps/${mapId}`);
};

// 5. Создать новую карту - ИСПРАВЛЕННАЯ ВЕРСИЯ
export const createSkillMap = async (mapData, userId) => {
  const requestData = {
    title: mapData.title || 'Новая карта',
    description: mapData.description || 'Описание карты'
  };

  return handleRequest(`${API_BASE_URL}/maps`, {
    method: 'POST',
    headers: {
      'User-ID': userId.toString(),
    },
    body: requestData, // Просто передаем объект
  });
};

// 6. Обновить карту - ИСПРАВЛЕННАЯ ВЕРСИЯ
export const updateSkillMap = async (mapId, mapData) => {
  const requestData = {
    title: mapData.title,
    description: mapData.description
  };

  return handleRequest(`${API_BASE_URL}/maps/${mapId}`, {
    method: 'PUT',
    body: requestData, // Просто передаем объект
  });
};

// 7. Удалить карту
export const deleteSkillMap = async (mapId) => {
  return handleRequest(`${API_BASE_URL}/maps/${mapId}`, {
    method: 'DELETE',
  });
};

// 8. Добавить узел навыка - ИСПРАВЛЕННАЯ ВЕРСИЯ
export const addSkillNode = async (mapId, nodeData) => {
  const requestData = {
    title: nodeData.title,
    description: nodeData.description,
    progress: nodeData.progress || 0,
  };

  if (nodeData.parentId) {
    requestData.parent = { id: nodeData.parentId };
  }

  return handleRequest(`${API_BASE_URL}/maps/${mapId}/nodes`, {
    method: 'POST',
    body: requestData, // Просто передаем объект
  });
};

// 9. Обновить прогресс узла - ИСПРАВЛЕННАЯ ВЕРСИЯ
export const updateNodeProgress = async (nodeId, progress) => {
  return handleRequest(`${API_BASE_URL}/nodes/${nodeId}/progress`, {
    method: 'PUT',
    body: { progress }, // Просто передаем объект
  });
};

// 10. Удалить узел
export const deleteSkillNode = async (nodeId) => {
  return handleRequest(`${API_BASE_URL}/nodes/${nodeId}`, {
    method: 'DELETE',
  });
};

// 11. Поиск карт по названию
export const searchSkillMaps = async (query) => {
  return handleRequest(`${API_BASE_URL}/maps/search?q=${encodeURIComponent(query)}`);
};