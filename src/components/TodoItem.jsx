function TodoItem({ todo, index, onToggleTodo, onDeleteTodo }) {
  const colorVariant = `color-${index % 4}`;

  return (
    <li className={`todo-item ${colorVariant} ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className={`todo-text ${todo.completed ? 'done' : ''}`}>
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        className="btn-delete"
        onClick={() => onDeleteTodo(todo.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;