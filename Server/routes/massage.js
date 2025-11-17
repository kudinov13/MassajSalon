const express = require('express');
const { getUserIdByToken } = require("../db/tokens");
const { getMassageTypes, addMassageAppointment, getUserAppointments } = require("../db/massage");
const massageRouter = express.Router();

// Получить все виды массажа
massageRouter.get("/types", async (req, res) => {
    try {
        const massageTypes = await getMassageTypes();
        res.status(200).json(massageTypes);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении видов массажа",
            error: error.message
        });
    }
});

// Записаться на массаж
massageRouter.post("/appointment", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const { massageTypeId, appointmentDate, notes } = req.body;
        
        if (!massageTypeId || !appointmentDate) {
            return res.status(400).json({
                message: "Необходимо указать тип массажа и дату записи"
            });
        }

        const appointment = await addMassageAppointment(userId, massageTypeId, appointmentDate, notes);
        res.status(201).json({
            message: "Запись на массаж создана успешно",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при создании записи",
            error: error.message
        });
    }
});

// Получить записи пользователя
massageRouter.get("/my-appointments", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const appointments = await getUserAppointments(userId);
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении записей",
            error: error.message
        });
    }
});

module.exports = massageRouter;