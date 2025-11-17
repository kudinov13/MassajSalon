import React from 'react';
import RegistrationForm from '../components/RegistrationForm/RegistrationForm';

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
    <div className="registration-page" style={{ padding: '40px 20px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#5d4037', marginBottom: '30px' }}>Регистрация</h1>
        <RegistrationForm onSubmit={handleRegistrationSubmit} />
      </div>
    </div>
  );
};

export default RegistrationView;