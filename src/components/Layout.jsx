import { Outlet } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Layout() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="container header-inner">
          <h1 className="app-title">CandidateHub</h1>
          <div className="header-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container app-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="container">© {new Date().getFullYear()} CandidateHub — Simple view</div>
      </footer>
    </div>
  );
}
