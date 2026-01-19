import TodoItem from './TodoItem';

export default function TodoList({ todos, onUpdateTodo, onDeleteTodo, onToggleTodo }) {
  const completedTodos = todos.filter(todo => todo.is_completed);
  const pendingTodos = todos.filter(todo => !todo.is_completed);

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
      {pendingTodos.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-purple-300 mb-4 px-4 pt-4">Pending</h3>
          <ul className="divide-y divide-white/10">
            {pendingTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdateTodo}
                onDelete={onDeleteTodo}
                onToggle={onToggleTodo}
              />
            ))}
          </ul>
        </div>
      )}

      {completedTodos.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-purple-300 mb-4 px-4 pt-4">Completed</h3>
          <ul className="divide-y divide-white/10">
            {completedTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdateTodo}
                onDelete={onDeleteTodo}
                onToggle={onToggleTodo}
              />
            ))}
          </ul>
        </div>
      )}

      {todos.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-16 w-16 rounded-full bg-purple-600/20 flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="mt-2 text-lg font-medium text-white">No todos yet</h3>
          <p className="mt-1 text-sm text-purple-200">Get started by creating your first todo.</p>
        </div>
      )}
    </div>
  );
}