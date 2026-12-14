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
    <form className="mb-6" onSubmit={handleSubmit}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder="Tulis tugas baru di sini..."
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-bold shadow-sm transition-all cursor-pointer"
        >
          + Tambah
        </button>
      </div>

      {/* Conditional Rendering 1: Pesan error validasi kosong */}
      {error && (
        <p className="mt-2 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
    </form>
  );
}

export default TodoForm;