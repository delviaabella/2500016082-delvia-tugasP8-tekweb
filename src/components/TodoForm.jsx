import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError('Tugas tidak boleh kosong! Silakan isi terlebih dahulu.');
      return;
    }

    onAddTodo(text.trim());
    setText('');
    setError('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          className="todo-input"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder="Tulis tugas baru di sini..."
        />
        <button type="submit" className="btn-add">
          + Tambah
        </button>
      </div>

      {/* Conditional Rendering 1: Pesan error validasi kosong */}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default TodoForm;