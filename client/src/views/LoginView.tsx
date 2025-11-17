import React from 'react';
import LoginForm from '../components/LoginForm/LoginForm';

const LoginView: React.FC = () => {
  const handleLoginSubmit = async (formData: any) => {
    try {
      console.log('Данные для входа:', formData);
      
      const response = await fetch('http://localhost:3001/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include' // Важно для работы с cookies
      });

      const result = await response.json();
      console.log('Ответ сервера при входе:', result);
      
      if (response.ok) {
        console.log('Успешный вход:', result);
        alert('Вход выполнен успешно!');
        // Перенаправляем на главную страницу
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
    <div className="login-page" style={{ padding: '40px 20px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#5d4037', marginBottom: '30px' }}>Вход в систему</h1>
        <LoginForm onSubmit={handleLoginSubmit} />
      </div>
    </div>
  );
};

export default LoginView;