// routes/auth.js
const express = require('express');
const md5 = require('md5');
const authRouter = express.Router();
const {getUserByLogin, addUser, getUserById} = require("../db/users");
const {addToken, getUserIdByToken, deleteByToken} = require("../db/tokens");

const COOKIE_NAME = "token";

// Регистрация
authRouter.post("/register", async (req, res) => {
    try {
        const { login, password, name, email, phone } = req.body;

        console.log('Получены данные для регистрации:', { login, name, email, phone });

        // Проверяем, нет ли уже пользователя с таким логином
        const existingUser = await getUserByLogin(login);
        if (existingUser) {
            return res.status(400).json({
                message: "Пользователь с таким логином уже существует"
            });
        }

        // Все новые пользователи регистрируются как 'client'
        const newUser = await addUser(login, password, { 
            name, 
            email, 
            phone,
            role: 'client' 
        });

        console.log('Пользователь создан:', newUser);

        res.status(201).json({
            message: "Пользователь успешно зарегистрирован",
            userId: newUser.id
        });
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        res.status(500).json({ 
            message: 'Ошибка сервера при регистрации' 
        });
    }
});

// Вход в систему
// routes/auth.js - исправленный метод входа
authRouter.post("/", async (req, res) => {
    try {
        const { login, email, password } = req.body;
        
        // Принимаем и login, и email
        const identifier = login || email;
        
        if (!identifier || !password) {
            return res.status(400).json({
                message: "Логин/Email и пароль обязательны"
            });
        }

        // Ищем пользователя по логину или email
        const user = await getUserByLogin(identifier);
        
        // Если не нашли по логину, пробуем найти по email
        if (!user) {
            const db = require("../db/db").getDb();
            user = await db.get(
                "SELECT * FROM users WHERE email = ?", 
                identifier
            );
        }

        if (!user) {
            return res.status(404).json({
                message: "Пользователь не найден"
            });
        }

        if (user.password !== md5(password)) {
            return res.status(400).json({
                message: "Пароль неверный"
            });
        }

        const token = await addToken(user.id);
        res.cookie(COOKIE_NAME, token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            secure: process.env.NODE_ENV === 'production'
        });

        // Формируем ответ с данными пользователя
        const userResponse = {
            id: user.id,
            login: user.login,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role || 'client'
        };

        res.status(200).json({
            ok: true,
            message: "Вход выполнен успешно",
            user: userResponse
        });
    } catch (error) {
        console.error('Ошибка входа:', error);
        res.status(500).json({ 
            message: 'Ошибка сервера' 
        });
    }
});

// Получить информацию о текущем пользователе
authRouter.get("/me", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({ 
            authenticated: false,
            message: "Пользователь не авторизован"
        });
    }

    try {
        const user = await getUserById(userId);
        
        if (!user) {
            return res.status(404).json({
                authenticated: false,
                message: "Пользователь не найден"
            });
        }
        
        res.status(200).json({
            authenticated: true,
            user: {
                id: user.id,
                login: user.login,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role || 'client'
            }
        });
    } catch (error) {
        res.status(500).json({ 
            message: 'Ошибка сервера',
            error: error.message 
        });
    }
});

// Выход из системы
authRouter.delete("/", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    await deleteByToken(token);
    res.clearCookie(COOKIE_NAME);
    res.status(200).json({ok: true});
});

// Проверка авторизации
authRouter.get("/check", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (userId) {
        res.status(200).json({ authenticated: true });
    } else {
        res.status(401).json({ authenticated: false });
    }
});

module.exports = authRouter;