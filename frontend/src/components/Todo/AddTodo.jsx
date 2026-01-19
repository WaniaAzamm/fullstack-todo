import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    onAddTodo({
      title: title.trim(),
      description: description.trim() || null
    });

    // Reset form
    setTitle('');
    setDescription('');
    setError('');
  };

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-xl font-bold text-white">Add a new todo</h3>
        <div className="mt-2 max-w-xl text-sm text-purple-200">
          <p>Enter the details for your new todo item.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-500/20 p-4 border border-red-500/30">
              <div className="text-sm text-red-200 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            </div>
          )}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-purple-200 mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full border border-purple-500/30 bg-white/10 backdrop-blur-sm placeholder-purple-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 py-3 px-4"
              placeholder="What needs to be done?"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-purple-200 mb-2">
              Description
            </label>
            <textarea
              id="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full border border-purple-500/30 bg-white/10 backdrop-blur-sm placeholder-purple-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 py-3 px-4"
              placeholder="Additional details (optional)"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200 transform hover:scale-105"
            >
              Add Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}