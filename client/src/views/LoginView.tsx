// views/LoginView.tsx
import React from 'react';
import LoginForm from '../components/LoginForm/LoginForm';
import { Link } from 'react-router-dom';

const LoginView: React.FC = () => {
  const handleLoginSubmit = async (formData: any) => {
    try {
      console.log('Данные для входа:', formData);
      
      const response = await fetch('http://localhost:3001/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          login: formData.login,
          password: formData.password
        }),
        credentials: 'include'
      });

      const result = await response.json();
      console.log('Ответ сервера при входе:', result);
      
      if (response.ok) {
        console.log('Успешный вход:', result);
        
        // Сохраняем данные пользователя в localStorage
        localStorage.setItem('user', JSON.stringify(result.user));
        
        alert('Вход выполнен успешно!');
        window.location.href = '/';
      } else {
        alert(result.message || 'Ошибка входа');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Ошибка соединения с сервером');
    }
  };

  return (
    <div className="login-page" style={{ 
      padding: '40px 20px', 
      background: '#f5f5f5', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{ 
        maxWidth: '400px', 
        margin: '0 auto',
        width: '100%'
      }}>
        <h1 style={{ 
          textAlign: 'center', 
          color: '#5d4037', 
          marginBottom: '30px',
          fontSize: '2rem'
        }}>Вход в систему</h1>
        <LoginForm onSubmit={handleLoginSubmit} />
        <div style={{
          textAlign: 'center',
          marginTop: '25px',
          paddingTop: '20px',
          borderTop: '1px solid #e0e0e0',
          color: '#666'
        }}>
          <p>Нет аккаунта? <Link to="/registration" style={{
            color: '#689f38',
            textDecoration: 'none',
            fontWeight: '600'
          }}>Зарегистрируйтесь</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;