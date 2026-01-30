import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [chatMessage, setChatMessage] = useState('')
  const [chatResponse, setChatResponse] = useState('')
  const [loading, setLoading] = useState(false)

  // Load todos on component mount
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos')
      const data = await response.json()
      setTodos(data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  const addTodo = async () => {
    if (!inputValue.trim()) return

    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputValue }),
      })

      if (response.ok) {
        const newTodo = await response.json()
        setTodos([...todos, newTodo])
        setInputValue('')
      }
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id)
    if (!todo) return

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...todo, completed: !todo.completed }),
      })

      if (response.ok) {
        const updatedTodo = await response.json()
        setTodos(todos.map(t => t.id === id ? updatedTodo : t))
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTodos(todos.filter(t => t.id !== id))
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  const sendChatMessage = async () => {
    if (!chatMessage.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: chatMessage }),
      })

      if (response.ok) {
        const data = await response.json()
        setChatResponse(data.message)
      }
    } catch (error) {
      console.error('Error sending chat message:', error)
      setChatResponse('Error: Could not send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <div className="container">
        <h1>Cloud Native Todo Chatbot</h1>

        {/* Todo Form */}
        <div className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add Todo</button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          <h2>Todos ({todos.length})</h2>
          {todos.length === 0 ? (
            <p>No todos yet. Add one above!</p>
          ) : (
            <ul>
              {todos.map((todo) => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                  <span
                    onClick={() => toggleTodo(todo.id)}
                    style={{ cursor: 'pointer', textDecoration: todo.completed ? 'line-through' : 'none' }}
                  >
                    {todo.text}
                  </span>
                  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Chat Interface */}
        <div className="chat-section">
          <h2>AI Chat Assistant</h2>
          <div className="chat-input">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Ask the AI assistant..."
              onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
            />
            <button onClick={sendChatMessage} disabled={loading}>
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
          {chatResponse && (
            <div className="chat-response">
              <strong>AI:</strong> {chatResponse}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App