import React from 'react';
import './ScheduleView.css';

const ScheduleView: React.FC = () => {
  const webinars = [
    {
      id: 1,
      title: 'Паразиты: влияние на организм и методы избавления',
      date: '2024-01-15',
      time: '19:00',
      duration: '90 минут',
      topics: ['Фитотерапия', 'Медикаментозные средства', 'Профилактика'],
      specialist: 'Кюльпер Т.А.'
    },
    {
      id: 2,
      title: 'Вирусы и иммунитет: поддержка и восстановление',
      date: '2024-01-20',
      time: '18:30',
      duration: '120 минут',
      topics: ['Фитотерапия', 'Укрепление иммунитета', 'Восстановление после болезней'],
      specialist: 'Кюльпер Т.А.'
    },
    {
      id: 3,
      title: 'Психосоматика и фитотерапия',
      date: '2024-01-25',
      time: '19:00',
      duration: '90 минут',
      topics: ['Влияние на тело', 'Польза и вред', 'Интегративные подходы'],
      specialist: 'Коюшева О.В.'
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="schedule-view">
      <div className="container">
        <h1>Расписание онлайн трансляций</h1>
        
        <div className="schedule-intro">
          <p>
            Присоединяйтесь к нашим онлайн трансляциям, где эксперты делятся ценными знаниями 
            о здоровье и гармонии. Все трансляции проходят в интерактивном формате с возможностью 
            задавать вопросы.
          </p>
        </div>

        <div className="webinars-list">
          {webinars.map(webinar => (
            <div key={webinar.id} className="webinar-card">
              <div className="webinar-header">
                <h3>{webinar.title}</h3>
                <div className="webinar-meta">
                  <span className="webinar-date">
                    📅 {formatDate(webinar.date)} в {webinar.time}
                  </span>
                  <span className="webinar-duration">⏱️ {webinar.duration}</span>
                </div>
              </div>

              <div className="webinar-content">
                <div className="webinar-topics">
                  <h4>Темы обсуждения:</h4>
                  <ul>
                    {webinar.topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="webinar-specialist">
                  <strong>Специалист:</strong> {webinar.specialist}
                </div>

                <div className="webinar-actions">
                  <button className="btn btn-primary">
                    📝 Записаться на трансляцию
                  </button>
                  <button className="btn btn-outline">
                    📋 Добавить в календарь
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="schedule-info">
          <h3>Как присоединиться к трансляции?</h3>
          <div className="info-steps">
            <div className="step">
              <div className="step-number">1</div>
              <p>Зарегистрируйтесь на сайте</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <p>Запишитесь на интересующую трансляцию</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <p>За час до начала получите ссылку на почту</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <p>Присоединяйтесь к трансляции в указанное время</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;