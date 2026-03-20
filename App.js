import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Navbar from './components/Navbar';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const PRIORITIES = ['All', 'High', 'Medium', 'Low'];
const STATUSES   = ['All', 'Pending', 'In Progress', 'Completed'];

function App() {
  const [tasks, setTasks]           = useState(() => {
    const saved = localStorage.getItem('tm_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [showForm, setShowForm]     = useState(false);
  const [editTask, setEditTask]     = useState(null);
  const [filterStatus, setFilterStatus]     = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery]       = useState('');
  const [sortBy, setSortBy]                 = useState('newest');
  const [darkMode, setDarkMode]             = useState(false);

  useEffect(() => {
    localStorage.setItem('tm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    setShowForm(false);
  };

  const updateTask = (taskData) => {
    setTasks(prev => prev.map(t => t.id === editTask.id ? { ...t, ...taskData } : t));
    setEditTask(null);
    setShowForm(false);
  };

  const deleteTask = (id) => {
    if (window.confirm('Delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const next = { Pending: 'In Progress', 'In Progress': 'Completed', Completed: 'Pending' };
      return { ...t, status: next[t.status] };
    }));
  };

  const openEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const openAdd = () => {
    setEditTask(null);
    setShowForm(true);
  };

  const categories = ['All', ...new Set(tasks.map(t => t.category).filter(Boolean))];

  const filtered = tasks
    .filter(t => filterStatus   === 'All' || t.status   === filterStatus)
    .filter(t => filterPriority === 'All' || t.priority === filterPriority)
    .filter(t => filterCategory === 'All' || t.category === filterCategory)
    .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 (t.description || '').toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'newest')   return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest')   return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'priority') {
        const order = { High: 0, Medium: 1, Low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sortBy === 'dueDate')  return new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999');
      return 0;
    });

  const stats = {
    total:      tasks.length,
    pending:    tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed:  tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Navbar
        onAdd={openAdd}
        darkMode={darkMode}
        toggleDark={() => setDarkMode(d => !d)}
      />
      <div className="main-container">
        <StatsBar stats={stats} />
        <FilterBar
          statuses={STATUSES}
          priorities={PRIORITIES}
          categories={categories}
          filterStatus={filterStatus}
          filterPriority={filterPriority}
          filterCategory={filterCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onStatusChange={setFilterStatus}
          onPriorityChange={setFilterPriority}
          onCategoryChange={setFilterCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
        />
        <TaskList
          tasks={filtered}
          onToggle={toggleStatus}
          onEdit={openEdit}
          onDelete={deleteTask}
          totalTasks={tasks.length}
        />
      </div>
      {showForm && (
        <TaskForm
          task={editTask}
          onSave={editTask ? updateTask : addTask}
          onClose={() => { setShowForm(false); setEditTask(null); }}
        />
      )}
    </div>
  );
}

export default App;
