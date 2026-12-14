function TodoItem({ todo, index, onToggleTodo, onDeleteTodo }) {
  const colorVariants = [
    'bg-blue-50 border-blue-200',
    'bg-emerald-50 border-emerald-200',
    'bg-amber-50 border-amber-200',
    'bg-rose-50 border-rose-200',
  ];

  const cardColor = colorVariants[index % 4];

  return (
    <li
      className={`flex items-center justify-between gap-3 p-4 rounded-xl border-2 transition-all shadow-sm ${cardColor} ${
        todo.completed ? 'opacity-65' : ''
      }`}
    >
      <label className="flex items-center gap-3 flex-1 cursor-pointer select-none">
        <input
          type="checkbox"
          className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span
          className={`text-base font-medium transition-all ${
            todo.completed ? 'line-through text-slate-400' : 'text-slate-800'
          }`}
        >
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-sm font-semibold transition-all cursor-pointer"
        onClick={() => onDeleteTodo(todo.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;