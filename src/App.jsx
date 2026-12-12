import { useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function CuteGirlSticker() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <button
      key={clickCount}
      type="button"
      className={`header-sticker${clickCount > 0 ? ' is-popping' : ''}`}
      onClick={() => setClickCount((count) => count + 1)}
      aria-label="Klik untuk membuat stiker bergerak"
    >
      <img
        className="header-sticker-image"
        src={`${import.meta.env.BASE_URL}girl-blue-bows-sticker.png`}
        alt="Stiker Gadis Pita Biru"
      />
    </button>
  );
}

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua'); // 'semua' | 'aktif' | 'selesai'

  // Lifting State Up: Tambah tugas baru
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // Lifting State Up: Ubah status selesai
  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Lifting State Up: Hapus tugas
  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Hitung statistik jumlah tugas total dan selesai
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  // Filter daftar tugas
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  const filterButtons = [
    { key: 'semua', label: 'Semua' },
    { key: 'aktif', label: 'Aktif' },
    { key: 'selesai', label: 'Selesai' },
  ];

  return (
    <div className="app-wrapper">
      <div className="todo-card">
        {/* Header Biru Tua + Stiker Gadis Bunga */}
        <header className="todo-header">
          <div className="header-left">
            <span className="todo-badge">Praktikum React</span>
            <h1 className="todo-title">My To-Do List!</h1>
          </div>

          <CuteGirlSticker />
        </header>

        <main className="todo-body">
          {/* Statistik Jumlah Tugas Total & Selesai */}
          <div className="stats-grid">
            <div className="stat-box stat-total">
              <span>Total Tugas</span>
              <span className="stat-number">{totalTodos}</span>
            </div>
            <div className="stat-box stat-done">
              <span>Tugas Selesai</span>
              <span className="stat-number">{completedTodos}</span>
            </div>
          </div>

          {/* Form Input */}
          <TodoForm onAddTodo={handleAddTodo} />

          {/* Filter (Semua / Aktif / Selesai) */}
          <div className="filter-group">
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                className={`filter-btn ${filter === btn.key ? `active-${btn.key}` : ''}`}
                onClick={() => setFilter(btn.key)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Daftar Tugas */}
          <TodoList
            todos={filteredTodos}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        </main>
      </div>
    </div>
  );
}

export default App;