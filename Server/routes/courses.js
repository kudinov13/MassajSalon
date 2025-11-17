const express = require('express');
const { getUserIdByToken } = require("../db/tokens");
const { getCourses, getCourseById, addCourse, updateCourse, getUserCourses, purchaseCourse, hasCourseAccess } = require("../db/courses");
const coursesRouter = express.Router();

// Получить все опубликованные курсы
coursesRouter.get("/", async (req, res) => {
    try {
        const { category } = req.query;
        let query = `SELECT * FROM courses WHERE is_published = 1`;
        let params = [];

        if (category) {
            query += ` AND category = ?`;
            params.push(category);
        }

        query += ` ORDER BY created_at DESC`;

        const courses = await getDb().all(query, params);
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении курсов",
            error: error.message
        });
    }
});

// Получить курс по ID
coursesRouter.get("/:id", async (req, res) => {
    try {
        const course = await getCourseById(req.params.id);
        if (!course) {
            return res.status(404).json({
                message: "Курс не найден"
            });
        }

        if (!course.is_published) {
            return res.status(403).json({
                message: "Курс не опубликован"
            });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении курса",
            error: error.message
        });
    }
});

// Админ: Создать новый курс
coursesRouter.post("/", async (req, res) => {
    try {
        const { title, description, category, price, duration, video_url, image_url } = req.body;
        
        if (!title || !description) {
            return res.status(400).json({
                message: "Название и описание обязательны"
            });
        }

        const course = await addCourse({
            title,
            description,
            category,
            price: price || 0,
            duration,
            video_url,
            image_url
        });

        res.status(201).json({
            message: "Курс создан успешно",
            course
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при создании курса",
            error: error.message
        });
    }
});

// Админ: Обновить курс
coursesRouter.put("/:id", async (req, res) => {
    try {
        const courseId = req.params.id;
        const { title, description, category, price, duration, video_url, image_url, is_published } = req.body;

        const updatedCourse = await updateCourse(courseId, {
            title,
            description,
            category,
            price,
            duration,
            video_url,
            image_url,
            is_published
        });

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Курс не найден"
            });
        }

        res.status(200).json({
            message: "Курс обновлен успешно",
            course: updatedCourse
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при обновлении курса",
            error: error.message
        });
    }
});

// Купить курс
coursesRouter.post("/:id/purchase", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const courseId = req.params.id;
        const purchase = await purchaseCourse(userId, courseId);
        
        res.status(200).json({
            message: "Курс успешно приобретен",
            purchase
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Получить курсы пользователя
coursesRouter.get("/user/my-courses", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const courses = await getUserCourses(userId);
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении курсов",
            error: error.message
        });
    }
});

// Проверить доступ к курсу
coursesRouter.get("/:id/access", async (req, res) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }

    try {
        const courseId = req.params.id;
        const hasAccess = await hasCourseAccess(userId, courseId);
        
        res.status(200).json({
            hasAccess: !!hasAccess
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при проверке доступа",
            error: error.message
        });
    }
});

module.exports = coursesRouter;