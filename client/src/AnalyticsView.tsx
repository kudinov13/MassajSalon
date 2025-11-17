import React from 'react';
import './SectionView.css';

const AnalyticsView: React.FC = () => {
  const laboratories = [
    {
      name: 'Инвитро',
      tests: ['Общий анализ крови', 'Биохимия', 'Гормоны', 'Витамины'],
      website: 'https://www.invitro.ru'
    },
    {
      name: 'Гемотест',
      tests: ['Иммунология', 'Аллергология', 'Генетика', 'Инфекции'],
      website: 'https://www.gemotest.ru'
    },
    {
      name: 'Мать и Дитя',
      tests: ['Гормональный профиль', 'Пренатальная диагностика', 'УЗИ'],
      website: 'https://www.mother.ru'
    }
  ];

  const doctors = [
    {
      specialty: 'Терапевт',
      description: 'Первичная диагностика, общее обследование'
    },
    {
      specialty: 'Эндокринолог',
      description: 'Гормональные нарушения, обмен веществ'
    },
    {
      specialty: 'Гастроэнтеролог',
      description: 'Заболевания ЖКТ, пищеварительной системы'
    },
    {
      specialty: 'Невролог',
      description: 'Нервная система, головные боли, нарушения сна'
    }
  ];

  return (
    <div className="section-view">
      <div className="container">
        <h1>Анализы и обследования</h1>
        
        <div className="section-content">
          <div className="content-block">
            <h2>Какие анализы можно сдать</h2>
            <p>
              Регулярные обследования помогают выявить проблемы со здоровьем на ранних стадиях. 
              Ниже представлен список анализов, которые можно сдать для предварительной диагностики.
            </p>
          </div>

          <div className="content-block">
            <h3>Лаборатории для сдачи анализов</h3>
            <div className="laboratories-list">
              {laboratories.map((lab, index) => (
                <div key={index} className="lab-card">
                  <h4>{lab.name}</h4>
                  <div className="lab-tests">
                    <strong>Основные анализы:</strong>
                    <ul>
                      {lab.tests.map((test, idx) => (
                        <li key={idx}>{test}</li>
                      ))}
                    </ul>
                  </div>
                  <a 
                    href={lab.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="lab-website"
                  >
                    🌐 Перейти на сайт
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="content-block">
            <h3>К каким врачам можно обратиться</h3>
            <div className="doctors-grid">
              {doctors.map((doctor, index) => (
                <div key={index} className="doctor-card">
                  <h4>{doctor.specialty}</h4>
                  <p>{doctor.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="content-block">
            <h3>Рекомендации по обследованию</h3>
            <div className="recommendations">
              <div className="recommendation">
                <h4>📋 Базовое обследование</h4>
                <ul>
                  <li>Общий анализ крови</li>
                  <li>Биохимический анализ крови</li>
                  <li>Общий анализ мочи</li>
                  <li>ЭКГ</li>
                  <li>УЗИ брюшной полости</li>
                </ul>
              </div>
              
              <div className="recommendation">
                <h4>🔍 Расширенное обследование</h4>
                <ul>
                  <li>Гормональный профиль</li>
                  <li>Анализ на витамины и микроэлементы</li>
                  <li>Иммунологическое исследование</li>
                  <li>Генетический скрининг</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;