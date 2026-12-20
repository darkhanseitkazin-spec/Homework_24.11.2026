import { useState } from 'react'
import TaskCard from './components/TaskCard.jsx'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'

const initialTasks = [
  {
    id: 'report',
    title: 'Написать отчёт',
    project: 'Альфа',
    dueDate: '2026-12-18',
    hours: 1.5,
    status: 'В работе',
  },
  {
    id: 'client-call',
    title: 'Позвонить клиенту',
    project: 'Бета',
    dueDate: '2026-12-19',
    hours: 0.5,
    status: 'В плане',
  },
  {
    id: 'invoice',
    title: 'Проверить счёт',
    project: 'Альфа',
    dueDate: '2026-12-21',
    hours: 2,
    status: 'Готово',
  },
  {
    id: 'homework',
    title: 'Сдать ДЗ',
    project: 'Бета',
    dueDate: '2026-12-19',
    hours: 1,
    status: 'В плане',
  },
]


function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [areTasksVisible, setAreTasksVisible] = useState(true)

  // Добавляет задачу в массив состояния.
  function handleAddTask(task) {
    setTasks((currentTasks) => [...currentTasks, task])
  }

  // Удаляет задачу из массива состояния по её идентификатору.
  function handleDeleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1080px] px-4 py-10 font-sans sm:px-8 sm:py-14">
      <Header
        subtitle="Мои проекты"
        title="Трекер задач на React"
      />
      <button
        type="button"
        className="mb-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        onClick={() => setAreTasksVisible((isVisible) => !isVisible)}
      >
        {areTasksVisible ? 'Скрыть задачи' : 'Показать задачи'}
      </button>
      <TaskForm onAdd={handleAddTask} />
      {areTasksVisible && (
        <section className="grid gap-3" aria-label="Список задач">
          <p className="text-lg font-bold text-on-surface">Всего: {tasks.length} задач</p>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              project={task.project}
              dueDate={task.dueDate}
              hours={task.hours}
              status={task.status}
              onDelete={handleDeleteTask}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default App
