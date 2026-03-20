import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SummaryBar from './components/SummaryBar';
import TaskFilter from './components/TaskFilter';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tm_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [filter, setFilter]     = useState('all');
  const [priority, setPriority] = useState('all');
  const [search, setSearch]     = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    localStorage.setItem('tm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now(), completed: false, createdAt: new Date().toISOString() };
    setTasks(prev => [newTask, ...prev]);
    setShowForm(false);
  };

  const updateTask = (updated) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
    setEditTask(null);
    setShowForm(false);
  };

  const toggleComplete = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    if (window.confirm('Clear all completed tasks?')) {
      setTasks(prev => prev.filter(t => !t.completed));
    }
  };

  const openEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const filteredTasks = tasks.filter(t => {
    const matchStatus   = filter === 'all' || (filter === 'active' ? !t.completed : t.completed);
    const matchPriority = priority === 'all' || t.priority === priority;
    const matchSearch   = t.title.toLowerCase().includes(search.toLowerCase()) ||
                          (t.description || '').toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="app-wrapper">
      <Navbar onAdd={() => { setEditTask(null); setShowForm(true); }} />
      <div className="main-container">
        <SummaryBar tasks={tasks} onClearCompleted={clearCompleted} />
        <TaskFilter
          filter={filter} setFilter={setFilter}
          priority={priority} setPriority={setPriority}
          search={search} setSearch={setSearch}
        />
        {showForm && (
          <TaskForm
            onSave={editTask ? updateTask : addTask}
            onCancel={() => { setShowForm(false); setEditTask(null); }}
            editTask={editTask}
          />
        )}
        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>{tasks.length === 0 ? 'No tasks yet. Click "+ Add Task" to get started!' : 'No tasks match your filters.'}</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onEdit={openEdit}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
