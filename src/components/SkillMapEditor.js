import React, { useState } from 'react';
import './SkillMapEditor.css';

const SkillMapEditor = ({ map, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: map?.title || '',
    description: map?.description || '',
  });

  const [nodes, setNodes] = useState(map?.nodes || []);
  const [newNode, setNewNode] = useState({
    title: '',
    description: '',
  });

  const handleSave = () => {
    // Подготавливаем данные для сохранения
    const saveData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
    };

    // Проверяем обязательные поля
    if (!saveData.title) {
      alert('Название карты обязательно для заполнения');
      return;
    }

    onSave(saveData);
  };

  const addNode = () => {
    if (!newNode.title.trim()) {
      alert('Название навыка обязательно');
      return;
    }

    const node = {
      id: Date.now(), // Временный ID для фронтенда
      title: newNode.title.trim(),
      description: newNode.description.trim(),
      progress: 0,
    };

    setNodes([...nodes, node]);
    setNewNode({
      title: '',
      description: '',
    });
  };

  const removeNode = (nodeId) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
  };

  return (
    <div className="skill-map-editor">
      <header className="editor-header">
        <h1>{map ? 'Редактировать карту' : 'Создать новую карту'}</h1>
        <div className="editor-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Отмена
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Сохранить
          </button>
        </div>
      </header>

      <div className="editor-content">
        <div className="form-section">
          <div className="form-group">
            <label>Название карты *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Например: Frontend Development"
              required
            />
          </div>

          <div className="form-group">
            <label>Описание</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Опишите цель этой карты навыков"
              rows="3"
            />
          </div>
        </div>

        <div className="nodes-section">
          <h3>Навыки ({nodes.length})</h3>
          
          <div className="add-node-form">
            <div className="form-row">
              <input
                type="text"
                placeholder="Название навыка *"
                value={newNode.title}
                onChange={(e) => setNewNode({...newNode, title: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && addNode()}
              />
              <input
                type="text"
                placeholder="Описание"
                value={newNode.description}
                onChange={(e) => setNewNode({...newNode, description: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && addNode()}
              />
              <button className="btn btn-primary" onClick={addNode}>
                Добавить
              </button>
            </div>
          </div>

          {nodes.length > 0 ? (
            <div className="nodes-list">
              {nodes.map(node => (
                <div key={node.id} className="node-item">
                  <div className="node-info">
                    <strong>{node.title}</strong>
                    {node.description && <span> - {node.description}</span>}
                  </div>
                  <button 
                    className="btn btn-danger"
                    onClick={() => removeNode(node.id)}
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-nodes">
              <p>Пока нет добавленных навыков. Навыки можно будет добавить после создания карты.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillMapEditor;