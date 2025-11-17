const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const { initDb } = require('./db/db');

const authRouter = require('./routes/auth');
const userRouter = require('./routes/user');
const massageRouter = require('./routes/massage');
const psychologistRouter = require('./routes/psychologist');
const coursesRouter = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3001;

// Инициализация базы данных
initDb();

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Роуты
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/massage', massageRouter);
app.use('/api/psychologist', psychologistRouter);
app.use('/api/courses', coursesRouter);

// Базовый маршрут для проверки сервера
app.get('/', (req, res) => {
  res.json({ message: '🚀 Сервер массажного салона работает!' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(` Сервер запущен на порту ${PORT}`);
  console.log(` База данных инициализирована`);
  console.log(` Доступно по адресу: http://localhost:${PORT}`);
});