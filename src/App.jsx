import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoList from './components/TodoList'
import './App.css'

const STORAGE_KEY = 'todos'

function App() {
  // Ленивая инициализация: localStorage читается только один раз при монтировании
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  const [filter, setFilter] = useState('all')

  // Синхронизация состояния с localStorage при каждом изменении списка
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) =>
    setTodos([...todos, { id: Date.now(), text, completed: false }])

  const toggleTodo = (id) =>
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id))

  const editTodo = (id, text) =>
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text } : todo)),
    )

  const clearCompleted = () =>
    setTodos(todos.filter((todo) => !todo.completed))

  // Производные данные считаем при рендере, отдельный useState не нужен
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount

  return (
    <main className="app">
      <header className="app-header">
        <h1>Мои задачи</h1>
        <p className="app-subtitle">
          Осталось выполнить: {activeCount} из {todos.length}
        </p>
      </header>

      <TodoForm onAdd={addTodo} />

      <TodoFilters
        filter={filter}
        onChange={setFilter}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />

      <TodoList
        todos={filteredTodos}
        totalCount={todos.length}
        filter={filter}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </main>
  )
}

export default App
