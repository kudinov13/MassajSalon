const express = require('express');
const {getUserIdByToken} = require("../db/tokens");
const {getUserByLogin, addUser, getUserById, updateUser} = require("../db/users");
const userRouter = express.Router();

// Получить данные текущего пользователя
userRouter.get("/", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    const user = await getUserById(userId);
    res.status(200).json(user);
});

// Регистрация нового пользователя
userRouter.post("/", async (req, res) => {
    const user = await getUserByLogin(req.body.login);
    if (user) {
        return res.status(400).json({
            message: "Такой пользователь уже есть"
        });
    }

    const newUser = await addUser(req.body.login, req.body.password, {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone
    });
    res.status(200).json(newUser);
});

// Обновить данные пользователя
userRouter.put("/", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const updatedUser = await updateUser(userId, {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone
        });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при обновлении данных",
            error: error.message
        });
    }
});

module.exports = userRouter;