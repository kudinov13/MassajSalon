import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SectionView.css';

const SelfMassageView: React.FC = () => {
  const [showTest, setShowTest] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const handleStartTest = () => {
    setShowTest(true);
  };

  const handleTestComplete = (score: number) => {
    setTestCompleted(true);
    console.log(`Результат теста по самомассажу: ${score} баллов`);
  };

  if (showTest && !testCompleted) {
    return (
      <div className="section-test">
        <h2>Тест по техникам самомассажа</h2>
        {/* Здесь будет компонент теста */}
        <button onClick={() => handleTestComplete(15)}>
          Завершить тест (заглушка)
        </button>
      </div>
    );
  }

  if (testCompleted) {
    return (
      <div className="section-result">
        <h2>Поздравляем с завершением теста!</h2>
        <p>На основе ваших результатов мы подобрали для вас подходящие техники самомассажа.</p>
        <div className="result-actions">
          <Link to="/courses?category=self_massage" className="btn btn-primary">
            🎬 Смотреть техники (5 минут)
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            🛍️ Приобрести полный курс
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-view">
      <div className="container">
        <h1>Самомассаж</h1>
        
        <div className="section-content">
          <div className="content-block">
            <h2>О техниках самомассажа</h2>
            <p>
              Самомассаж - это эффективный способ снять напряжение, улучшить кровообращение 
              и поддержать тонус мышц в домашних условиях. Регулярное выполнение техник 
              самомассажа помогает предотвратить многие проблемы со здоровьем.
            </p>
          </div>

          <div className="content-block">
            <h3>Какие техники бывают:</h3>
            <ul>
              <li>🖐️ Классический ручной массаж</li>
              <li>📏 Массаж с использованием роллеров</li>
              <li>⚡ Вибромассаж</li>
              <li>🔥 Точечный массаж (акупрессура)</li>
              <li>💆‍♀️ Лимфодренажный массаж</li>
            </ul>
          </div>

          <div className="content-block">
            <h3>Средства и приборы:</h3>
            <p>
              Для самомассажа можно использовать различные средства: массажные масла, 
              кремы, специальные роллеры, массажеры, аппликаторы. Важно подбирать 
              средства согласно типу кожи и целям массажа.
            </p>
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

export default SelfMassageView;