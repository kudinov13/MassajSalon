import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../services/api';
import styles from './CourseCard.module.css';

interface CourseCardProps {
  course: Course;
  onPurchase?: (courseId: number) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onPurchase }) => {
  const handlePurchase = () => {
    if (onPurchase) {
      onPurchase(course.id);
    }
  };

  const getCategoryName = (category: string): string => {
    const categoryMap: { [key: string]: string } = {
      'self_massage': 'Самомассаж',
      'kinezio': 'Кинезио упражнения',
      'tibetan_bowls': 'Тибетские чаши',
      'psychology': 'Психология',
      'nails_care': 'Уход за ногтями',
      'posture_correction': 'Коррекция осанки',
      'diagnostics': 'Диагностика'
    };
    
    return categoryMap[category] || category;
  };

  return (
    <div className={styles.courseCard}>
      <div className={styles.courseImage}>
        {course.image_url ? (
          <img src={course.image_url} alt={course.title} />
        ) : (
          <div className={styles.imagePlaceholder}>
            🎬
          </div>
        )}
        {!course.is_published && (
          <div className={styles.unpublishedBadge}>Черновик</div>
        )}
      </div>
      
      <div className={styles.courseContent}>
        <h3 className={styles.courseTitle}>{course.title}</h3>
        <p className={styles.courseDescription}>{course.description}</p>
        
        <div className={styles.courseMeta}>
          <span className={styles.duration}>⏱️ {course.duration}</span>
          <span className={styles.category}>🏷️ {getCategoryName(course.category)}</span>
        </div>
        
        <div className={styles.coursePrice}>
          {course.price > 0 ? (
            <span className={styles.price}>{course.price} ₽</span>
          ) : (
            <span className={styles.free}>Бесплатно</span>
          )}
        </div>

        <div className={styles.courseActions}>
          <Link 
            to={`/course/${course.id}`} 
            className={styles.detailsBtn}
          >
            📖 Подробнее
          </Link>
          <button 
            onClick={handlePurchase}
            className={styles.purchaseBtn}
            disabled={!course.is_published}
          >
            {course.is_published ? '🛒 Купить' : 'Недоступно'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;