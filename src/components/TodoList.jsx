import TodoItem from './TodoItem';

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  // Conditional Rendering 2: Tampilkan pesan jika daftar kosong
  if (todos.length === 0) {
    return (
      <div className="text-center py-10 px-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 text-slate-500 font-medium">
        Belum ada tugas
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3 list-none p-0 m-0">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          index={index}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;