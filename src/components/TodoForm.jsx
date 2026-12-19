import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    // Отсекаем пустые строки и строки из одних пробелов
    if (!text.trim()) return

    onAdd(text.trim())
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Что нужно сделать?"
        aria-label="Текст новой задачи"
      />
      <button className="btn" type="submit">
        Добавить
      </button>
    </form>
  )
}

export default TodoForm
