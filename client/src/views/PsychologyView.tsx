import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SectionView.css';

const PsychologyView: React.FC = () => {
  const [showTest, setShowTest] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const handleStartTest = () => {
    setShowTest(true);
  };

  const handleTestComplete = (score: number) => {
    setTestCompleted(true);
    console.log(`Результат психологического теста: ${score} баллов`);
  };

  if (showTest && !testCompleted) {
    return (
      <div className="section-test">
        <h2>Психологический тест</h2>
        {/* Здесь будет компонент теста */}
        <button onClick={() => handleTestComplete(18)} className="btn btn-primary">
          Завершить тест (заглушка)
        </button>
      </div>
    );
  }

  if (testCompleted) {
    return (
      <div className="section-result">
        <h2>Спасибо за прохождение теста!</h2>
        <p>На основе ваших ответов мы подготовили для вас персонализированные рекомендации.</p>
        
        <div className="video-recommendation">
          <h3>🎬 Рекомендуемое видео:</h3>
          <div className="video-card">
            <h4>"Психосоматика: как эмоции влияют на здоровье"</h4>
            <p>В этом видео мы разберем ваши основные проблемы и пути их решения</p>
            <button className="btn btn-primary">Смотреть видео</button>
          </div>
        </div>

        <div className="result-actions">
          <Link to="/courses?category=psychology" className="btn btn-primary">
            📚 Видео уроки по психосоматике
          </Link>
          <Link to="/appointment" className="btn btn-secondary">
            👥 Запись на консультацию с психологом
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-view">
      <div className="container">
        <h1>Психология и психосоматика</h1>
        
        <div className="section-content">
          <div className="content-block">
            <h2>Психосоматика: связь души и тела</h2>
            <p>
              Психосоматика изучает влияние психологических факторов на возникновение 
              и течение телесных заболеваний. Наши мысли, эмоции и переживания напрямую 
              влияют на физическое здоровье и могут проявляться в виде различных симптомов.
            </p>
          </div>

          <div className="content-block">
            <h3>Как эмоции влияют на органы и системы:</h3>
            <div className="organs-impact">
              <div className="impact-item">
                <h4>❤️ Сердце и сосуды</h4>
                <p>Стресс, тревога, гнев - повышенное давление, аритмия</p>
              </div>
              <div className="impact-item">
                <h4>🫁 Дыхательная система</h4>
                <p>Подавленные эмоции - астма, затрудненное дыхание</p>
              </div>
              <div className="impact-item">
                <h4>🍽️ Пищеварительная система</h4>
                <p>Тревожность, беспокойство - язвы, СРК, расстройства</p>
              </div>
              <div className="impact-item">
                <h4>🦴 Опорно-двигательный аппарат</h4>
                <p>Напряжение, стресс - боли в спине, мышечные зажимы</p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h3>Что мы предлагаем:</h3>
            <ul>
              <li>🔍 Диагностика психосоматических причин заболеваний</li>
              <li>💡 Консультации с профессиональным психологом</li>
              <li>📚 Обучающие видео-курсы по психосоматике</li>
              <li>🛠️ Практические техники работы с эмоциями</li>
              <li>🌿 Интеграция психологических и телесных практик</li>
            </ul>
          </div>

          <div className="content-block">
            <h3>Наш психолог:</h3>
            <div className="specialist-card">
              <div className="specialist-info">
                <h4>Коюшева Оксана Викторовна</h4>
                <p className="specialist-title">Психолог, специалист по психосоматике</p>
                <p className="specialist-description">
                  Опыт работы более 10 лет. Специализация: психосоматические расстройства, 
                  работа с тревожностью, паническими атаками, психологическими причинами 
                  хронических заболеваний.
                </p>
              </div>
              <Link to="/appointment" className="btn btn-primary">
                Записаться на консультацию
              </Link>
            </div>
          </div>

          <div className="section-actions">
            <button onClick={handleStartTest} className="btn btn-primary">
              🧪 Пройти психологический тест
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychologyView;