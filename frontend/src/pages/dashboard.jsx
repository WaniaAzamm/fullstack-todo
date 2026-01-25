import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import ApiService from '../services/api';
import TodoList from '../components/Todo/TodoList';
import AddTodo from '../components/Todo/AddTodo';
import ChatBot from '../components/ChatBot/ChatBot';

export default function DashboardPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/signin');
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch (error) {
      console.error('Error parsing user data:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/signin');
      return;
    }

    const fetchTodos = async () => {
      try {
        const todosData = await ApiService.getTodos();
        setTodos(Array.isArray(todosData) ? todosData : []);
      } catch (error) {
        console.error('Error fetching todos:', error);
        setTodos([]); // Initialize with empty array on error
        if (error.message.includes('401')) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          router.push('/signin');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const handleAddTodo = async (newTodo) => {
    try {
      const createdTodo = await ApiService.createTodo(newTodo);
      setTodos([createdTodo, ...todos]);
    } catch (error) {
      console.error('Error creating todo:', error);
    }
  };

  const handleUpdateTodo = async (updatedTodo) => {
    try {
      const response = await ApiService.updateTodo(updatedTodo.id, updatedTodo);
      setTodos(todos.map(todo =>
        todo.id === updatedTodo.id ? response : todo
      ));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    try {
      await ApiService.deleteTodo(todoId);
      setTodos(todos.filter(todo => todo.id !== todoId));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleToggleTodo = async (todoId) => {
    try {
      const response = await ApiService.toggleTodoStatus(todoId);
      setTodos(todos.map(todo =>
        todo.id === todoId ? response : todo
      ));
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/signin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mb-4"></div>
          <span className="text-white text-lg">Loading your dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span className="text-xl font-semibold text-white">Todo Pro</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="ml-3 relative">
                <div className="text-sm text-gray-300">
                  <span>Welcome, {user?.first_name || user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="ml-4 btn btn-outline"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="pb-6 border-b border-gray-800 sm:flex sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="card bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Add New Task</h2>
              <AddTodo onAddTodo={handleAddTodo} />
            </div>
            <div className="card bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">AI Task Assistant</h2>
              <ChatBot
                onAddTodo={handleAddTodo}
                onUpdateTodo={handleUpdateTodo}
                todos={todos}
              />
            </div>
          </div>

          <div className="mt-8 card bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Your Tasks</h2>
            <TodoList
              todos={todos}
              onUpdateTodo={handleUpdateTodo}
              onDeleteTodo={handleDeleteTodo}
              onToggleTodo={handleToggleTodo}
            />
          </div>
        </div>
      </main>
    </div>
  );
}