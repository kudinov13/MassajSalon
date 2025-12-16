// views/AdminView.tsx
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import UsersList from '../components/Admin/UsersList';
import './AdminView.css';

const AdminView: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/admin/check', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setIsAdmin(data.isAdmin);
      }
    } catch (err) {
      console.error('Ошибка проверки прав:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Проверка прав доступа...</div>;
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-view">
      <div className="container">
        <h1>Панель администратора</h1>
        
        <div className="admin-sections">
          <div className="admin-section">
            <h2>👥 Управление пользователями</h2>
            <UsersList />
          </div>
          
          <div className="admin-section">
            <h2>📊 Статистика</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Всего пользователей</h3>
                <p className="stat-number">--</p>
              </div>
              <div className="stat-card">
                <h3>Активных курсов</h3>
                <p className="stat-number">--</p>
              </div>
              <div className="stat-card">
                <h3>Записей на прием</h3>
                <p className="stat-number">--</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;