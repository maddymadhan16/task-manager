import React from 'react';

function Navbar({ onAdd }) {
  return (
    <nav className="app-navbar">
      <div className="navbar-brand">
        <span className="brand-icon">✅</span>
        <span className="brand-name">Task Manager</span>
      </div>
      <button className="btn-add-task" onClick={onAdd}>
        + Add Task
      </button>
    </nav>
  );
}

export default Navbar;
