const statusStyles = {
  'В плане': 'bg-primary-container text-on-primary-container',
  'В работе': 'bg-secondary-container text-on-secondary-container',
  'Готово': 'bg-primary-container text-on-primary-container',
}

// Форматирует срок задачи из ISO-формата в формат ДД.ММ.ГГГГ.
function formatDueDate(dueDate) {
  const [year, month, day] = dueDate.split('-')
  return `${day}.${month}.${year}`
}

// Форматирует оценку времени с десятичной запятой.
function formatHours(hours) {
  return `${Number(hours).toLocaleString('ru-RU')} ч.`
}

// Показывает карточку задачи с данными, полученными через props.
function TaskCard({ id, title, project, dueDate, hours, status, onDelete }) {
  return (
    <article className="grid gap-4 rounded-card border border-outline/20 bg-surface p-5 shadow-card sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="min-w-0">
        <h2 className="mb-1 [overflow-wrap:anywhere] text-lg font-bold text-on-surface">{title}</h2>
        <p className="[overflow-wrap:anywhere] text-sm text-on-surface-variant">Проект: {project}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 sm:items-center sm:gap-6">
        <div>
          <p className="text-sm text-on-surface-variant">Срок</p>
          <p className="font-bold text-on-surface">{dueDate ? formatDueDate(dueDate) : 'Не указан'}</p>
        </div>
        <div>
          <p className="text-sm text-on-surface-variant">Оценка</p>
          <p className="font-bold text-on-surface">{formatHours(hours)}</p>
        </div>
        <span className={`w-fit rounded-pill px-3 py-1.5 text-sm font-bold ${statusStyles[status]}`}>
          {status}
        </span>
        <button
          type="button"
          className="w-fit rounded-lg border-2 border-error bg-error px-4 py-2 font-bold text-on-error shadow-md transition-colors hover:bg-error/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
          onClick={() => onDelete(id)}
        >
          Удалить
        </button>
      </div>
    </article>
  )
}

export default TaskCard
