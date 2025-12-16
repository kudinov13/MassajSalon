// index.js
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const { initDb } = require('./db/db');

const authRouter = require('./routes/auth');
const userRouter = require('./routes/user');
const massageRouter = require('./routes/massage');
const psychologistRouter = require('./routes/psychologist');
const coursesRouter = require('./routes/courses');
const adminRouter = require('./routes/admin'); // Добавляем админ роутер

const app = express();
const PORT = process.env.PORT || 3001;

// Инициализация базы данных
initDb();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Логирование запросов
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Роуты
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/massage', massageRouter);
app.use('/api/psychologist', psychologistRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/admin', adminRouter); // Подключаем админ роутер

// Базовый маршрут для проверки сервера
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Сервер Harmony Spa работает!',
    version: '1.0.0',
    admin: {
      login: 'admin@harmonyspa.ru',
      password: 'Admin123!'
    }
  });
});

// Обработка ошибок 404
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Маршрут не найден',
    path: req.originalUrl
  });
});

// Обработка ошибок сервера
app.use((err, req, res, next) => {
  console.error('Ошибка сервера:', err);
  res.status(500).json({
    message: 'Внутренняя ошибка сервера',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
  console.log(`🌐 Доступно по адресу: http://localhost:${PORT}`);
  console.log(`📊 Админ-панель: http://localhost:${PORT}/api/admin/check`);
  console.log(`🔑 Администратор: admin@harmonyspa.ru / Admin123!`);
});