import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './DiagnosticsView.css';

const DiagnosticsView: React.FC = () => {
  return (
    <div className="diagnostics">
      <div className="container">
        <div className="diagnostics-layout">
          {/* Боковое меню */}
          <aside className="diagnostics-sidebar">
            <h3>Виды диагностики</h3>
            <nav className="diagnostics-nav">
              <Link to="/diagnostics/nails" className="nav-item">
                💅 Диагностика ногтей
              </Link>
              <Link to="/diagnostics/tongue" className="nav-item">
                👅 Диагностика языка
              </Link>
              <Link to="/diagnostics/eyes" className="nav-item">
                👁️ Диагностика глаз
              </Link>
              <Link to="/diagnostics/skin" className="nav-item">
                🌟 Диагностика кожи
              </Link>
              <Link to="/diagnostics/posture" className="nav-item">
                🚶 Диагностика тела и осанки
              </Link>
            </nav>
          </aside>

          {/* Основной контент */}
          <main className="diagnostics-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticsView;