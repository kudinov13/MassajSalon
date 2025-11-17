import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      {/* Герой секция */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Harmony Spa</h1>
            <p className="hero-subtitle">
              Оздоровительный центр гармонии тела и души
            </p>
            <p className="hero-description">
              Профессиональная диагностика, массаж, психологическая поддержка 
              и уникальные оздоровительные практики для вашего благополучия
            </p>
            <div className="hero-buttons">
              <Link to="/diagnostics" className="btn btn-primary">
                🩺 Пройти диагностику
              </Link>
              <Link to="/shop" className="btn btn-secondary">
                🛍️ Магазин курсов
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="features">
        <div className="container">
          <h2>Наши направления</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Диагностика</h3>
              <p>Комплексная диагностика организма по различным методикам</p>
              <Link to="/diagnostics" className="feature-link">Подробнее →</Link>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💆</div>
              <h3>Самомассаж</h3>
              <p>Техники самомассажа для домашнего применения</p>
              <Link to="/self-massage" className="feature-link">Подробнее →</Link>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🧘</div>
              <h3>Кинезио упражнения</h3>
              <p>Оздоровительные упражнения для тела и осанки</p>
              <Link to="/kinezio" className="feature-link">Подробнее →</Link>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎵</div>
              <h3>Тибетские чаши</h3>
              <p>Звуко-вибрационная терапия для гармонизации</p>
              <Link to="/tibetan-bowls" className="feature-link">Подробнее →</Link>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>Психология</h3>
              <p>Психосоматика и консультации психолога</p>
              <Link to="/psychology" className="feature-link">Подробнее →</Link>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Магазин</h3>
              <p>Травы, сборы, курсы и оздоровительная продукция</p>
              <Link to="/shop" className="feature-link">Подробнее →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Специальные предложения */}
      <section className="offers">
        <div className="container">
          <h2>Специальные предложения</h2>
          <div className="offers-grid">
            <div className="offer-card">
              <h3>🎁 Бесплатная диагностика</h3>
              <p>При первой записи на консультацию</p>
            </div>
            <div className="offer-card">
              <h3>📚 Курсы со скидкой</h3>
              <p>Скидка 20% на все видео-курсы</p>
            </div>
            <div className="offer-card">
              <h3>👥 Приведи друга</h3>
              <p>Получи скидку 15% за рекомендацию</p>
            </div>
          </div>
        </div>
      </section>

      {/* Музыкальное сопровождение */}
      <section className="music-section">
        <div className="container">
          <h2>Музыка для релаксации</h2>
          <div className="music-player">
            <audio controls className="audio-player">
              <source src="/audio/tibetan-bowls.mp3" type="audio/mpeg" />
              Ваш браузер не поддерживает аудио элементы.
            </audio>
            <p>Тибетские поющие чаши для медитации и релаксации</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;