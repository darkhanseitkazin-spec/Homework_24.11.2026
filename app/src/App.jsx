import { useState } from 'react'
import TaskCard from './components/TaskCard.jsx'
import Header from './components/Header.jsx'

const tasks = [
  {
    title: 'Написать отчёт',
    project: 'Альфа',
    dueDate: '2026-12-18',
    hours: 1.5,
    status: 'В работе',
  },
  {
    title: 'Позвонить клиенту',
    project: 'Бета',
    dueDate: '2026-12-19',
    hours: 0.5,
    status: 'В плане',
  },
  {
    title: 'Проверить счёт',
    project: 'Альфа',
    dueDate: '2026-12-21',
    hours: 2,
    status: 'Готово',
  },
  {
    title: 'Сдать ДЗ',
    project: 'Бета',
    dueDate: '2026-12-19',
    hours: 1,
    status: 'В плане',
  },
]


function App() {
  const [areTasksVisible, setAreTasksVisible] = useState(true)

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
        {areTasksVisible ? 'Скрыть траты' : 'Показать траты'}
      </button>
      {areTasksVisible && (
        <section className="grid gap-3" aria-label="Список задач">
          {tasks.map((task) => (
            <TaskCard
              key={task.title}
              title={task.title}
              project={task.project}
              dueDate={task.dueDate}
              hours={task.hours}
              status={task.status}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default App
