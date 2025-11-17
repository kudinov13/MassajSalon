import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { API, Course } from '../services/api';
import './CoursesView.css';

const CoursesView: React.FC = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, [category]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await API.courses.getAll(category || undefined);
      setCourses(data);
    } catch (err) {
      setError('Ошибка при загрузке курсов');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (courseId: number) => {
    try {
      await API.courses.purchase(courseId);
      alert('Курс успешно приобретен!');
      // Можно перенаправить на страницу курса или обновить список
    } catch (err) {
      alert('Ошибка при покупке курса');
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Загрузка курсов...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="courses-view">
      <div className="container">
        <div className="courses-header">
          <h1>Наши курсы</h1>
          {category && (
            <p className="category-info">
              Категория: {getCategoryName(category)}
            </p>
          )}
        </div>

        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-image">
                {course.image_url ? (
                  <img src={course.image_url} alt={course.title} />
                ) : (
                  <div className="course-image-placeholder">
                    🎬
                  </div>
                )}
              </div>
              
              <div className="course-content">
                <h3>{course.title}</h3>
                <p className="course-description">{course.description}</p>
                
                <div className="course-meta">
                  <span className="course-duration">⏱️ {course.duration}</span>
                  <span className="course-category">🏷️ {getCategoryName(course.category)}</span>
                </div>
                
                <div className="course-price">
                  {course.price > 0 ? (
                    <span className="price">{course.price} ₽</span>
                  ) : (
                    <span className="price-free">Бесплатно</span>
                  )}
                </div>

                <div className="course-actions">
                  <Link 
                    to={`/course/${course.id}`} 
                    className="btn btn-outline"
                  >
                    📖 Подробнее
                  </Link>
                  <button 
                    onClick={() => handlePurchase(course.id)}
                    className="btn btn-primary"
                  >
                    🛒 Купить
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {courses.length === 0 && (
          <div className="no-courses">
            <h3>Курсы не найдены</h3>
            <p>Попробуйте выбрать другую категорию или зайдите позже</p>
            <Link to="/" className="btn btn-primary">
              На главную
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

// Вспомогательная функция для получения читаемого названия категории
const getCategoryName = (category: string): string => {
  const categoryMap: { [key: string]: string } = {
    'self_massage': 'Самомассаж',
    'kinezio': 'Кинезио упражнения',
    'tibetan_bowls': 'Тибетские чаши',
    'psychology': 'Психология',
    'nails_care': 'Уход за ногтями',
    'posture_correction': 'Коррекция осанки',
    'diagnostics': 'Диагностика',
    'spa_recipes': 'SPA рецепты',
    'aromatherapy': 'Ароматерапия'
  };
  
  return categoryMap[category] || category;
};

export default CoursesView;