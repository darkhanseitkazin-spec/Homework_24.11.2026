// Отображает заголовок страницы и его подпись.
function Header({ title, subtitle }) {
  return (
    <header className="mb-8">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.12em] text-primary">{subtitle}</p>
      <h1 className="text-[clamp(34px,6vw,52px)] font-bold leading-tight tracking-[-0.04em] text-on-surface">
        {title}
      </h1>
    </header>
  )
}

export default Header
