import { useEffect, useRef, useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const editRef = useRef(null)

  // После входа в режим редактирования сразу ставим курсор в поле
  useEffect(() => {
    if (isEditing) {
      editRef.current?.focus()
      editRef.current?.select()
    }
  }, [isEditing])

  const startEditing = () => {
    setDraft(todo.text)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setIsEditing(false)
    setDraft(todo.text)
  }

  const saveEditing = () => {
    const nextText = draft.trim()

    if (!nextText) {
      cancelEditing()
      return
    }

    onEdit(todo.id, nextText)
    setIsEditing(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') saveEditing()
    if (event.key === 'Escape') cancelEditing()
  }

  return (
    <li className={`todo-item${todo.completed ? ' is-completed' : ''}`}>
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Отметить задачу «${todo.text}»`}
      />

      {isEditing ? (
        <div className="todo-edit">
          <input
            ref={editRef}
            className="todo-edit-input"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Новый текст задачи"
          />

          <div className="todo-edit-actions">
            <button
              type="button"
              className="btn btn-small"
              onClick={saveEditing}
            >
              Сохранить
            </button>
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={cancelEditing}
            >
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <>
          <span
            className="todo-text"
            title="Двойной клик — редактировать"
            onDoubleClick={startEditing}
          >
            {todo.text}
          </span>

          <button
            type="button"
            className="btn-icon"
            onClick={() => onDelete(todo.id)}
            aria-label={`Удалить задачу «${todo.text}»`}
          >
            ×
          </button>
        </>
      )}
    </li>
  )
}

export default TodoItem
