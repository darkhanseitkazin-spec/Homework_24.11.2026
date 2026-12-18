import { useState } from 'react'

const initialForm = {
  title: '',
  project: '',
  dueDate: '',
  hours: '',
}

// Показывает форму добавления новой задачи.
function TaskForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  // Обновляет значение управляемого поля формы.
  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  // Проверяет поля и передаёт новую задачу в App.
  function handleSubmit(event) {
    event.preventDefault()
    const title = form.title.trim()
    const hours = Number(form.hours)
    const nextErrors = {}

    if (title === '') {
      nextErrors.title = 'Введите название задачи.'
    }
    if (form.hours.trim() === '' || Number.isNaN(hours) || hours <= 0) {
      nextErrors.hours = 'Введите число часов больше нуля.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAdd({
      id: `${Date.now()}-${title}`,
      title,
      project: form.project.trim() || 'Без проекта',
      dueDate: form.dueDate,
      hours,
      status: 'В плане',
    })
    setForm(initialForm)
  }

  return (
    <form
      className="mb-6 grid gap-4 rounded-card border border-outline/20 bg-surface p-5 shadow-card"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-bold text-on-surface">Добавить задачу</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-on-surface">
          Название задачи
          <input
            className="min-h-11 rounded-lg border border-outline/40 px-3 font-normal outline-none focus:border-primary"
            name="title"
            value={form.title}
            onChange={handleChange}
            type="text"
          />
          {errors.title && <span className="font-normal text-red-700">{errors.title}</span>}
        </label>
        <label className="grid gap-2 text-sm font-bold text-on-surface">
          Проект (необязательно)
          <input
            className="min-h-11 rounded-lg border border-outline/40 px-3 font-normal outline-none focus:border-primary"
            name="project"
            value={form.project}
            onChange={handleChange}
            type="text"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-on-surface">
          Срок (необязательно)
          <input
            className="min-h-11 rounded-lg border border-outline/40 px-3 font-normal outline-none focus:border-primary"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            type="date"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-on-surface">
          Оценка, часов
          <input
            className="min-h-11 rounded-lg border border-outline/40 px-3 font-normal outline-none focus:border-primary"
            name="hours"
            value={form.hours}
            onChange={handleChange}
            type="number"
            min="0.5"
            step="0.5"
          />
          {errors.hours && <span className="font-normal text-red-700">{errors.hours}</span>}
        </label>
      </div>
      <button
        type="submit"
        className="min-h-11 w-fit rounded-lg bg-primary px-5 py-2 font-bold text-on-primary"
      >
        Добавить
      </button>
    </form>
  )
}

export default TaskForm
