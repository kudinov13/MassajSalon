import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SectionView.css';

const KinezioView: React.FC = () => {
  const [showTest, setShowTest] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const handleStartTest = () => {
    setShowTest(true);
  };

  const handleTestComplete = (score: number) => {
    setTestCompleted(true);
    console.log(`Результат теста по КОУТ: ${score} баллов`);
  };

  if (showTest && !testCompleted) {
    return (
      <div className="section-test">
        <h2>Тест по кинезио оздоровительным упражнениям</h2>
        {/* Здесь будет компонент теста */}
        <button onClick={() => handleTestComplete(12)} className="btn btn-primary">
          Завершить тест (заглушка)
        </button>
      </div>
    );
  }

  if (testCompleted) {
    return (
      <div className="section-result">
        <h2>Отличная работа!</h2>
        <p>На основе ваших результатов мы подготовили для вас индивидуальный комплекс упражнений.</p>
        
        <div className="video-lessons">
          <h3>🎬 Мини-уроки (10 минут каждый):</h3>
          <div className="lessons-grid">
            <div className="lesson-card">
              <h4>Лицо</h4>
              <p>Упражнения для мышц лица и шеи</p>
            </div>
            <div className="lesson-card">
              <h4>Нижние конечности</h4>
              <p>Упражнения для ног и стоп</p>
            </div>
            <div className="lesson-card">
              <h4>Таз и тело</h4>
              <p>Укрепление корсетных мышц</p>
            </div>
          </div>
        </div>

        <div className="result-actions">
          <Link to="/courses?category=kinezio" className="btn btn-primary">
            🎬 Смотреть уроки
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            🛍️ Приобрести полный курс
          </Link>
          <Link to="/appointment" className="btn btn-outline">
            📅 Запись на индивидуальное занятие (60 мин)
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-view">
      <div className="container">
        <h1>Кинезио оздоровительные упражнения тела (КОУТ)</h1>
        
        <div className="section-content">
          <div className="content-block">
            <h2>Что такое КОУТ?</h2>
            <p>
              Кинезио оздоровительные упражнения тела (КОУТ) - это комплекс специальных упражнений, 
              направленных на восстановление и поддержание здоровья опорно-двигательного аппарата, 
              улучшение осанки и общее оздоровление организма.
            </p>
          </div>

          <div className="content-block">
            <h3>Для чего нужны КОУТ:</h3>
            <ul>
              <li>✅ Улучшение осанки и походки</li>
              <li>✅ Снятие мышечного напряжения</li>
              <li>✅ Улучшение гибкости и подвижности суставов</li>
              <li>✅ Профилактика заболеваний опорно-двигательного аппарата</li>
              <li>✅ Восстановление после травм и операций</li>
              <li>✅ Повышение общего тонуса организма</li>
            </ul>
          </div>

          <div className="content-block">
            <h3>Зоны тела для работы:</h3>
            <div className="zones-grid">
              <div className="zone-card">
                <h4>👤 Лицо и шея</h4>
                <p>Упражнения для мимических мышц, снятия напряжения в шее</p>
              </div>
              <div className="zone-card">
                <h4>🦵 Нижние конечности</h4>
                <p>Укрепление мышц ног, улучшение кровообращения</p>
              </div>
              <div className="zone-card">
                <h4>🦴 Таз и корпус</h4>
                <p>Стабилизация таза, укрепление мышц кора</p>
              </div>
              <div className="zone-card">
                <h4>💪 Верхние конечности</h4>
                <p>Упражнения для рук, плечевого пояса</p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h3>Формат курсов:</h3>
            <div className="courses-format">
              <div className="format-item">
                <h4>🎯 Мини-курс (20 минут)</h4>
                <p>Базовые упражнения для ежедневного применения</p>
              </div>
              <div className="format-item">
                <h4>⚡ Средний курс (40 минут)</h4>
                <p>Расширенный комплекс с углубленной проработкой</p>
              </div>
              <div className="format-item">
                <h4>🏆 Полный курс (60 минут)</h4>
                <p>Комплексная программа для всех зон тела</p>
              </div>
            </div>
          </div>

          <div className="section-actions">
            <button onClick={handleStartTest} className="btn btn-primary">
              🧪 Пройти тест
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KinezioView;