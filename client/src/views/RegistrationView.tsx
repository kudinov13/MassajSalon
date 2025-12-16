// views/RegistrationView.tsx
import React from 'react';
import RegistrationForm from '../components/RegistrationForm/RegistrationForm';
import { Link } from 'react-router-dom';

const RegistrationView: React.FC = () => {
  const handleRegistrationSubmit = async (formData: any) => {
    try {
      console.log('Отправка данных регистрации:', formData);
      
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      console.log('Ответ сервера при регистрации:', result);
      
      if (response.ok) {
        console.log('Успешная регистрация:', result);
        alert('Регистрация прошла успешно! Теперь вы можете войти.');
        // Перенаправляем на страницу входа
        window.location.href = '/login';
      } else {
        alert(result.message || 'Ошибка регистрации');
      }
    } catch (error) {
      console.error('Ошибка при регистрации:', error);
      alert('Ошибка соединения с сервером');
    }
  };

  return (
    <div className="registration-page" style={{ 
      padding: '40px 20px', 
      background: '#f5f5f5', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{ 
        maxWidth: '500px', 
        margin: '0 auto',
        width: '100%'
      }}>
        <h1 style={{ 
          textAlign: 'center', 
          color: '#5d4037', 
          marginBottom: '30px',
          fontSize: '2rem'
        }}>Регистрация</h1>
        <RegistrationForm onSubmit={handleRegistrationSubmit} />
        <div style={{
          textAlign: 'center',
          marginTop: '25px',
          paddingTop: '20px',
          borderTop: '1px solid #e0e0e0',
          color: '#666'
        }}>
          <p>Уже есть аккаунт? <Link to="/login" style={{
            color: '#689f38',
            textDecoration: 'none',
            fontWeight: '600'
          }}>Войдите</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationView;