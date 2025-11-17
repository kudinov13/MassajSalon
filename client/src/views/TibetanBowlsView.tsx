import React from 'react';
import { Link } from 'react-router-dom';
import './SectionView.css';

const TibetanBowlsView: React.FC = () => {
  return (
    <div className="section-view">
      <div className="container">
        <h1>Тибетские чаши</h1>
        
        <div className="section-content">
          <div className="content-block">
            <h2>Звуко-акустическая вибрационная терапия</h2>
            <p>
              Тибетские поющие чаши - древний инструмент для медитации, релаксации и оздоровления. 
              Их звуковые вибрации оказывают глубокое воздействие на тело и сознание, способствуя 
              гармонизации энергетических потоков и снятию напряжения.
            </p>
          </div>

          <div className="content-block">
            <h3>Инструменты звуковой терапии:</h3>
            <div className="instruments-grid">
              <div className="instrument-card">
                <h4>🎵 Тибетские чаши</h4>
                <p>Металлические чаши, создающие многогранные звуковые вибрации</p>
              </div>
              <div className="instrument-card">
                <h4>🎼 Глюкофон</h4>
                <p>Современный инструмент с нежным мелодичным звучанием</p>
              </div>
              <div className="instrument-card">
                <h4>🎶 Камертоны</h4>
                <p>Точные звуковые частоты для настройки организма</p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <h3>Эффекты звуковой терапии:</h3>
            <ul>
              <li>🌊 Глубокое расслабление и снятие стресса</li>
              <li>💤 Улучшение качества сна</li>
              <li>🧠 Снижение тревожности и беспокойства</li>
              <li>🩸 Нормализация артериального давления</li>
              <li>⚡ Восстановление энергетического баланса</li>
              <li>🎯 Улучшение концентрации и ясности мышления</li>
            </ul>
          </div>

          <div className="content-block">
            <h3>Видео-курсы:</h3>
            <div className="video-courses">
              <div className="video-course">
                <h4>🎬 Вводный курс (20 минут)</h4>
                <p>Знакомство с инструментами, базовые техники звуковой терапии</p>
                <Link to="/shop" className="btn btn-small">Купить</Link>
              </div>
              <div className="video-course">
                <h4>🎬 Продвинутый курс (40 минут)</h4>
                <p>Углубленные практики, работа с конкретными проблемами</p>
                <Link to="/shop" className="btn btn-small">Купить</Link>
              </div>
              <div className="video-course">
                <h4>🎬 Полный курс (60 минут)</h4>
                <p>Комплексная программа звуко-вибрационной терапии</p>
                <Link to="/shop" className="btn btn-small">Купить</Link>
              </div>
            </div>
          </div>

          {/* Аудио плеер для демонстрации */}
          <div className="content-block">
            <h3>Попробуйте звучание:</h3>
            <div className="audio-demo">
              <audio controls className="audio-player">
                <source src="/audio/tibetan-bowls-demo.mp3" type="audio/mpeg" />
                Ваш браузер не поддерживает аудио элементы.
              </audio>
              <p>Фрагмент звучания тибетских поющих чаш</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TibetanBowlsView;