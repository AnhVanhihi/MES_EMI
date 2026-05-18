import { Link, Outlet } from 'react-router-dom'

export default function MainLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">MES Platform</div>
        <nav>
          <Link to="/sql-editor">SQL Editor</Link>
          <Link to="/runtime">Runtime Query</Link>
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <strong>Runtime Query Platform</strong>
            <span>Phase 1</span>
          </div>
        </header>

        <section className="content">
          <Outlet />
        </section>
      </main>
    </div>
  )
}
