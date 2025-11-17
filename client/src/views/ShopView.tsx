import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ShopView.css';

const ShopView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Все товары', icon: '🛍️' },
    { id: 'aromatherapy', name: 'Ароматерапия', icon: '🌿' },
    { id: 'spa_recipes', name: 'SPA рецепты', icon: '🧴' },
    { id: 'self_massage', name: 'Курсы самомассажа', icon: '💆' },
    { id: 'kinezio', name: 'Кинезио упражнения', icon: '🧘' },
    { id: 'tibetan_bowls', name: 'Тибетские чаши', icon: '🎵' },
    { id: 'psychology', name: 'Психология', icon: '🧠' },
    { id: 'nutrition', name: 'Рецепты питания', icon: '🍽️' }
  ];

  // Заглушка данных товаров
  const products = [
    {
      id: 1,
      name: 'Травяной сбор "Успокоение"',
      category: 'aromatherapy',
      price: 890,
      image: '/api/placeholder/300/200',
      description: 'Сбор трав для снятия стресса и улучшения сна'
    },
    {
      id: 2,
      name: 'SPA скраб для тела',
      category: 'spa_recipes',
      price: 650,
      image: '/api/placeholder/300/200',
      description: 'Натуральный скраб с кофе и маслами'
    },
    {
      id: 3,
      name: 'Курс "Основы самомассажа"',
      category: 'self_massage',
      price: 2990,
      image: '/api/placeholder/300/200',
      description: '20-минутный видео-курс по техникам самомассажа'
    },
    {
      id: 4,
      name: 'Полный курс КОУТ',
      category: 'kinezio',
      price: 4990,
      image: '/api/placeholder/300/200',
      description: '60-минутный комплекс упражнений для всего тела'
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="shop-view">
      <div className="container">
        <h1>Магазин оздоровительной продукции</h1>
        
        {/* Категории */}
        <div className="shop-categories">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Товары */}
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              
              <div className="product-content">
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                
                <div className="product-price">
                  {product.price} ₽
                </div>

                <div className="product-actions">
                  <button className="btn btn-primary">
                    🛒 В корзину
                  </button>
                  <button className="btn btn-outline">
                    💖 В избранное
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>Товары не найдены</h3>
            <p>Попробуйте выбрать другую категорию</p>
          </div>
        )}

        {/* Информация о доставке */}
        <div className="delivery-info">
          <h3>🚚 Условия доставки</h3>
          <div className="delivery-options">
            <div className="delivery-option">
              <h4>Курьерская доставка</h4>
              <p>По Москве - 1-2 дня, 300 ₽</p>
            </div>
            <div className="delivery-option">
              <h4>Почта России</h4>
              <p>По всей России - 5-14 дней, от 200 ₽</p>
            </div>
            <div className="delivery-option">
              <h4>Самовывоз</h4>
              <p>Москва, ул. Примерная, 123 - бесплатно</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopView;