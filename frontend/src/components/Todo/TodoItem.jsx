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
    <li className={`px-6 py-4 ${todo.is_completed ? 'bg-gray-900/50' : 'bg-gray-900'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.is_completed}
            onChange={handleToggle}
            className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-700 rounded bg-gray-800 border-2"
          />
          <div className="ml-4 min-w-0 flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  rows="2"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="btn btn-primary text-xs px-3 py-1.5"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn btn-outline text-xs px-3 py-1.5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className={`text-sm font-medium ${todo.is_completed ? 'line-through text-gray-400' : 'text-white'}`}>
                  {todo.title}
                </p>
                {todo.description && (
                  <p className={`text-sm mt-1 ${todo.is_completed ? 'line-through text-gray-500' : 'text-gray-400'}`}>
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
              className="btn btn-outline text-xs px-3 py-1.5"
            >
              Edit
            </button>
          )}
          <button
            onClick={handleDelete}
            className="btn btn-outline text-xs px-3 py-1.5 text-red-400 border-red-500/30 hover:bg-red-500/10"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
        {todo.updated_at !== todo.created_at && (
          <span>Updated: {new Date(todo.updated_at).toLocaleDateString()}</span>
        )}
      </div>
    </li>
  );
}