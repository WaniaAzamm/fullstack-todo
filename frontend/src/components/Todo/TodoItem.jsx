import { useState } from 'react';

export default function TodoItem({ todo, onUpdate, onDelete, onToggle }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleSave = () => {
    onUpdate({
      ...todo,
      title: editText,
      description: editDescription
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleDelete = () => {
    onDelete(todo.id);
  };

  return (
    <li className={`px-4 py-4 sm:px-6 ${todo.is_completed ? 'bg-purple-600/10' : 'bg-white/5'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.is_completed}
            onChange={handleToggle}
            className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-purple-300 rounded bg-white/10 border border-purple-500/30"
          />
          <div className="ml-3 min-w-0 flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="block w-full px-3 py-2 border border-purple-500/30 bg-white/10 backdrop-blur-sm placeholder-purple-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="block w-full px-3 py-2 border border-purple-500/30 bg-white/10 backdrop-blur-sm placeholder-purple-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  rows="2"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center px-3 py-1.5 border border-purple-500/30 text-xs font-medium rounded text-purple-200 bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className={`text-sm font-medium ${todo.is_completed ? 'line-through text-purple-300' : 'text-white'}`}>
                  {todo.title}
                </p>
                {todo.description && (
                  <p className={`text-sm ${todo.is_completed ? 'line-through text-purple-400' : 'text-purple-200'}`}>
                    {todo.description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex space-x-2">
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center px-3 py-1.5 border border-purple-500/30 text-xs font-medium rounded text-purple-200 bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200"
            >
              Edit
            </button>
          )}
          <button
            onClick={handleDelete}
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-purple-400">
        <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
        {todo.updated_at !== todo.created_at && (
          <span>Updated: {new Date(todo.updated_at).toLocaleDateString()}</span>
        )}
      </div>
    </li>
  );
}