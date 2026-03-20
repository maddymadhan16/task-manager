# ✅ Task Manager App — React JS

A fully functional Task Manager web application built with React JS, featuring task creation, filtering, priority management, and dark mode.

## 🚀 Live Features

- ➕ **Add / Edit / Delete Tasks** — Full CRUD with form validation
- 🔄 **Status Tracking** — Pending → In Progress → Completed with one click
- 🎯 **Priority Levels** — High, Medium, Low with color coding
- 🏷️ **Categories** — Work, Personal, Study, Health, Finance, Shopping
- 🔍 **Search & Filter** — Real-time search + filter by status, priority, category
- 📊 **Progress Bar** — Visual completion progress across all tasks
- 📅 **Due Dates** — Set deadlines with overdue highlighting
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 💾 **Persistent Storage** — All tasks saved in localStorage
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React JS 18 | UI Framework |
| React Hooks (useState, useEffect) | State Management |
| React Components | Modular Architecture |
| CSS3 | Styling & Dark Mode |
| localStorage | Data Persistence |
| uuid | Unique ID Generation |

## 📁 Project Structure

```
task-manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js       # Top navigation with dark mode toggle
│   │   ├── StatsBar.js     # Task statistics + progress bar
│   │   ├── FilterBar.js    # Search, filter, and sort controls
│   │   ├── TaskList.js     # Renders task grid
│   │   ├── TaskCard.js     # Individual task card with actions
│   │   └── TaskForm.js     # Add/Edit task modal form
│   ├── App.js              # Main component with all state logic
│   ├── App.css             # Complete stylesheet
│   └── index.js            # React entry point
├── package.json
└── README.md
```

## ⚙️ How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/maddymadhan16/task-manager.git
   cd task-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## ✨ Key React Concepts Used

- `useState` — Managing tasks, filters, form state, dark mode
- `useEffect` — Persisting tasks to localStorage, applying dark mode
- Props — Passing data and callbacks between components
- Conditional Rendering — Empty states, overdue highlighting
- List Rendering — Dynamic task cards with `.map()`
- Controlled Components — Form inputs with React state
- Component Composition — 6 modular reusable components

## 👨‍💻 Developer

**Madhankumar M** — Full Stack Developer  
📧 madhankumar0948@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/madhankumar-m) | [GitHub](https://github.com/maddymadhan16)
