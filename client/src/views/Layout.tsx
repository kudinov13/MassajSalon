import React from 'react';
import { Outlet, Link, useNavigate } from "react-router-dom";
import { API } from "../services/api";
import './Layout.css';

const Layout = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);
  const [userRole, setUserRole] = React.useState<string>('');

  React.useEffect(() => {
    checkAuth();
  }, []);
  

  const checkAuth = async () => {
    try {
      const userData = await API.user.getCurrentUser();
      setUser(userData);
      setIsLoggedIn(true);
      setUserRole(userData.role || 'client'); // Добавляем получение роли
    } catch (error) {
      setIsLoggedIn(false);
      setUser(null);
      setUserRole('');
    }
  };

  const handleLogout = async () => {
    try {
      await API.auth.logout();
      setIsLoggedIn(false);
      setUser(null);
      setUserRole('');
      navigate('/');
    } catch (error) {
      console.error('Ошибка при выходе:', error);
    }
  };

  return (
    <div className="layout">
      {/* Хедер */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="contacts">
              <span>📞 +7 (999) 123-45-67</span>
              <span>✉️ info@massage-salon.ru</span>
            </div>
            <div className="auth-buttons">
              {isLoggedIn ? (
                <div className="user-menu">
                  <span>Добро пожаловать, {user?.name}</span>
                  {userRole === 'admin' && (
                    <Link to="/admin" className="auth-btn admin-btn">
                      ⚙️ Админ-панель
                    </Link>
                  )}
                  <button onClick={handleLogout} className="logout-btn">Выйти</button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="auth-btn">Вход</Link>
                  <Link to="/registration" className="auth-btn">Регистрация</Link>
                </>
              )}
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <div className="container">
            <Link to="/" className="logo">
              <span>🌿 Harmony Spa</span>
            </Link>
            
            <ul className="nav-menu">
              <li className="nav-item dropdown">
                <span>Диагностика ▼</span>
                <ul className="dropdown-menu">
                  <li><Link to="/diagnostics/nails">Диагностика ногтей</Link></li>
                  <li><Link to="/diagnostics/tongue">Диагностика языка</Link></li>
                  <li><Link to="/diagnostics/eyes">Диагностика глаз</Link></li>
                  <li><Link to="/diagnostics/skin">Диагностика кожи</Link></li>
                  <li><Link to="/diagnostics/posture">Диагностика тела и осанки</Link></li>
                </ul>
              </li>
              
              <li><Link to="/analytics">Анализы</Link></li>
              <li><Link to="/self-massage">Самомассаж</Link></li>
              <li><Link to="/kinezio">Кинезио упражнения</Link></li>
              <li><Link to="/tibetan-bowls">Тибетские чаши</Link></li>
              <li><Link to="/psychology">Психология</Link></li>
              <li><Link to="/schedule">Расписание</Link></li>
              <li><Link to="/shop">Магазин</Link></li>
              
            </ul>

            <Link to="/appointment" className="appointment-btn">
              📅 Записаться
            </Link>
          </div>
        </nav>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Футер */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="team-section">
              <h3>Наша команда</h3>
              <div className="team-members">
                <div className="team-member">
                  <h4>Кюльпер Татьяна Альбертовна</h4>
                  <p>Фельдшер (массажист, тренер КОУТ)</p>
                </div>
                <div className="team-member">
                  <h4>Кюльпер Татьяна Альбертовна</h4>
                  <p>Арома-фито терапевт</p>
                </div>
                <div className="team-member">
                  <h4>Тимкина Наталья Александровна</h4>
                  <p>Коуч тета хилинг и массажист вибро акустическими тибетскими чашами</p>
                </div>
                <div className="team-member">
                  <h4>Коюшева Оксана Викторовна</h4>
                  <p>Психолог</p>
                </div>
              </div>
            </div>
            
            <div className="footer-contacts">
              <h3>Контакты</h3>
              <p>📞 +7 (999) 123-45-67</p>
              <p>✉️ info@massage-salon.ru</p>
              <p>🕒 Ежедневно 9:00 - 21:00</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;