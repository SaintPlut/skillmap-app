import React, { useState } from 'react';
import './SkillMapEditor.css';

const SkillMapEditor = ({ map, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: map?.title || '',
    description: map?.description || '',
    nodes: map?.nodes || []
  });

  const [newNode, setNewNode] = useState({
    title: '',
    description: '',
    parentId: null
  });

  const handleSave = () => {
    onSave(formData);
  };

  const addNode = () => {
    if (!newNode.title.trim()) return;

    const node = {
      id: Date.now(), // Временный ID
      ...newNode,
      progress: 0,
      children: []
    };

    setFormData({
      ...formData,
      nodes: [...formData.nodes, node]
    });

    setNewNode({
      title: '',
      description: '',
      parentId: null
    });
  };

  const removeNode = (nodeId) => {
    setFormData({
      ...formData,
      nodes: formData.nodes.filter(node => node.id !== nodeId)
    });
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
            <label>Название карты</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Например: Frontend Development"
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
          <h3>Навыки</h3>
          
          <div className="add-node-form">
            <div className="form-row">
              <input
                type="text"
                placeholder="Название навыка"
                value={newNode.title}
                onChange={(e) => setNewNode({...newNode, title: e.target.value})}
              />
              <input
                type="text"
                placeholder="Описание"
                value={newNode.description}
                onChange={(e) => setNewNode({...newNode, description: e.target.value})}
              />
              <button className="btn btn-primary" onClick={addNode}>
                Добавить
              </button>
            </div>
          </div>

          <div className="nodes-list">
            {formData.nodes.map(node => (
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
        </div>
      </div>
    </div>
  );
};

export default SkillMapEditor;