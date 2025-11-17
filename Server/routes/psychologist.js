const express = require('express');
const { getUserIdByToken } = require("../db/tokens");
const { getPsychologists, addPsychologistSession, getUserSessions } = require("../db/psychologist");
const psychologistRouter = express.Router();

// Получить всех психологов
psychologistRouter.get("/", async (req, res) => {
    try {
        const psychologists = await getPsychologists();
        res.status(200).json(psychologists);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении списка психологов",
            error: error.message
        });
    }
});

// Записаться на консультацию к психологу
psychologistRouter.post("/session", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const { psychologistId, sessionDate, notes } = req.body;
        
        if (!psychologistId || !sessionDate) {
            return res.status(400).json({
                message: "Необходимо указать психолога и дату консультации"
            });
        }

        const session = await addPsychologistSession(userId, psychologistId, sessionDate, notes);
        res.status(201).json({
            message: "Запись на консультацию создана успешно",
            session
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при создании записи",
            error: error.message
        });
    }
});

// Получить консультации пользователя
psychologistRouter.get("/my-sessions", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const sessions = await getUserSessions(userId);
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении консультаций",
            error: error.message
        });
    }
});

module.exports = psychologistRouter;