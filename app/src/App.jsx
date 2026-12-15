import TaskCard from './components/TaskCard.jsx'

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
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1080px] px-4 py-10 font-sans sm:px-8 sm:py-14">
      <header className="mb-8">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.12em] text-primary">Мои проекты</p>
        <h1 className="text-[clamp(34px,6vw,52px)] font-bold leading-tight tracking-[-0.04em] text-on-surface">
          Трекер задач на React
        </h1>
      </header>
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
    </main>
  )
}

export default App
