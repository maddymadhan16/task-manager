import React, { useState, useEffect } from 'react';

const emptyForm = {
  title: '',
  description: '',
  priority: 'medium',
  category: 'Work',
  dueDate: '',
};

function TaskForm({ onSave, onCancel, editTask }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editTask) {
      setForm({
        title:       editTask.title       || '',
        description: editTask.description || '',
        priority:    editTask.priority    || 'medium',
        category:    editTask.category    || 'Work',
        dueDate:     editTask.dueDate     || '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [editTask]);

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }
    setError('');
    if (editTask) {
      onSave({ ...editTask, ...form });
    } else {
      onSave(form);
    }
  };

  return (
    <div className="task-form-card">
      <div className="task-form-header">
        <h3>{editTask ? '✏️ Edit Task' : '➕ New Task'}</h3>
        <button className="close-btn" onClick={onCancel}>✕</button>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="form-row">
        <div className="form-group full">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            placeholder="What needs to be done?"
            value={form.title}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group full">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Add more details (optional)..."
            value={form.description}
            onChange={handleChange}
            rows={2}
          />
        </div>
      </div>

      <div className="form-row three-col">
        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="Work">💼 Work</option>
            <option value="Personal">👤 Personal</option>
            <option value="Study">📚 Study</option>
            <option value="Health">🏃 Health</option>
            <option value="Other">📌 Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button className="btn-save" onClick={handleSubmit}>
          {editTask ? 'Update Task' : 'Add Task'}
        </button>
      </div>
    </div>
  );
}

export default TaskForm;
