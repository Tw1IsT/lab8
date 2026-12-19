import TodoItem from './TodoItem'

const EMPTY_MESSAGES = {
  all: 'Задач пока нет. Добавьте первую задачу.',
  active: 'Активных задач нет — всё сделано!',
  completed: 'Выполненных задач пока нет.',
}

function TodoList({ todos, totalCount, filter, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    // Если список вообще пуст — подсказываем, как начать.
    // Если пуст только выбранный фильтр — сообщаем об этом.
    const message =
      totalCount === 0
        ? EMPTY_MESSAGES.all
        : (EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all)

    return <p className="empty-state">{message}</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default TodoList
