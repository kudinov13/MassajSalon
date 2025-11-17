import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DiagnosticBase.css';

interface DiagnosticBaseProps {
  title: string;
  description: string;
  content: string;
  testQuestions: Array<{
    question: string;
    options: string[];
  }>;
  onTestComplete: (score: number) => void;
  courseCategory: string;
}

const DiagnosticBase: React.FC<DiagnosticBaseProps> = ({
  title,
  description,
  content,
  testQuestions,
  onTestComplete,
  courseCategory
}) => {
  const [showTest, setShowTest] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [testCompleted, setTestCompleted] = useState(false);

  const handleStartTest = () => {
    setShowTest(true);
    setCurrentQuestion(0);
    setAnswers([]);
    setTestCompleted(false);
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Тест завершен
      const score = newAnswers.reduce((sum, answer) => sum + (answer + 1), 0);
      setTestCompleted(true);
      onTestComplete(score);
    }
  };

  const getResultMessage = (score: number) => {
    if (score <= 10) return "Отличный результат! Ваше здоровье в хорошем состоянии.";
    if (score <= 20) return "Хороший результат. Есть небольшие моменты для улучшения.";
    return "Рекомендуем обратить внимание на ваше здоровье. Пройдите наши курсы для улучшения состояния.";
  };

  if (showTest && !testCompleted) {
    return (
      <div className="diagnostic-test">
        <h2>Тест: {title}</h2>
        <div className="test-progress">
          Вопрос {currentQuestion + 1} из {testQuestions.length}
        </div>
        
        <div className="test-question">
          <h3>{testQuestions[currentQuestion].question}</h3>
          <div className="test-options">
            {testQuestions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="test-option"
                onClick={() => handleAnswer(index)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (testCompleted) {
    const score = answers.reduce((sum, answer) => sum + (answer + 1), 0);
    return (
      <div className="diagnostic-result">
        <h2>Результаты теста</h2>
        <div className="result-score">
          Ваш результат: <strong>{score} баллов</strong>
        </div>
        <div className="result-message">
          {getResultMessage(score)}
        </div>
        
        <div className="result-actions">
          <Link to={`/courses?category=${courseCategory}`} className="btn btn-primary">
            🎬 Смотреть видео-урок (5 минут)
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            🛍️ Приобрести полный курс
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="diagnostic-base">
      <h1>{title}</h1>
      <p className="diagnostic-description">{description}</p>
      
      <div className="diagnostic-content">
        <h2>О диагностике</h2>
        <div className="content-text">
          {content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="diagnostic-actions">
        <button onClick={handleStartTest} className="btn btn-primary">
          🧪 Пройти тест
        </button>
      </div>
    </div>
  );
};

export default DiagnosticBase;