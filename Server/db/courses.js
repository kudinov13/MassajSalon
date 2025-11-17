const { getDb } = require("./db");

const TABLE_COURSES = "courses";
const TABLE_USER_COURSES = "user_courses"; // Новая таблица вместо заказов

module.exports = {
    // Получить все курсы (для админа)
    getCourses: async () => await getDb().all(`SELECT * FROM ${TABLE_COURSES} ORDER BY created_at DESC`),

    // Получить опубликованные курсы
    getPublishedCourses: async () => await getDb().all(
        `SELECT * FROM ${TABLE_COURSES} WHERE is_published = 1 ORDER BY created_at DESC`
    ),

    // Получить курс по ID
    getCourseById: async (id) => await getDb().get(
        `SELECT * FROM ${TABLE_COURSES} WHERE id = ?`,
        id
    ),

    // Создать новый курс
    addCourse: async (courseData) => {
        const { title, description, category, price, duration, video_url, image_url } = courseData;
        
        const result = await getDb().run(
            `INSERT INTO ${TABLE_COURSES} (title, description, category, price, duration, video_url, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            title, description, category, price, duration, video_url, image_url
        );

        return await getDb().get(`SELECT * FROM ${TABLE_COURSES} WHERE id = ?`, result.lastID);
    },

    // Обновить курс
    updateCourse: async (id, courseData) => {
        const { title, description, category, price, duration, video_url, image_url, is_published } = courseData;
        
        const fields = [];
        const values = [];

        if (title !== undefined) { fields.push('title = ?'); values.push(title); }
        if (description !== undefined) { fields.push('description = ?'); values.push(description); }
        if (category !== undefined) { fields.push('category = ?'); values.push(category); }
        if (price !== undefined) { fields.push('price = ?'); values.push(price); }
        if (duration !== undefined) { fields.push('duration = ?'); values.push(duration); }
        if (video_url !== undefined) { fields.push('video_url = ?'); values.push(video_url); }
        if (image_url !== undefined) { fields.push('image_url = ?'); values.push(image_url); }
        if (is_published !== undefined) { fields.push('is_published = ?'); values.push(is_published); }

        if (fields.length === 0) {
            throw new Error("Нет данных для обновления");
        }

        values.push(id);

        await getDb().run(
            `UPDATE ${TABLE_COURSES} SET ${fields.join(', ')} WHERE id = ?`,
            values
        );

        return await getDb().get(`SELECT * FROM ${TABLE_COURSES} WHERE id = ?`, id);
    },

    // Купить курс (вместо создания заказа)
    purchaseCourse: async (userId, courseId) => {
        // Проверяем, есть ли уже доступ к курсу
        const existingAccess = await getDb().get(
            `SELECT * FROM ${TABLE_USER_COURSES} WHERE user_id = ? AND course_id = ?`,
            userId, courseId
        );

        if (existingAccess) {
            throw new Error("У вас уже есть доступ к этому курсу");
        }

        // Получаем информацию о курсе
        const course = await getDb().get(
            `SELECT * FROM ${TABLE_COURSES} WHERE id = ? AND is_published = 1`,
            courseId
        );

        if (!course) {
            throw new Error("Курс не найден или не опубликован");
        }

        // Создаем запись о доступе
        const result = await getDb().run(
            `INSERT INTO ${TABLE_USER_COURSES} (user_id, course_id, purchased_at, purchase_price) VALUES (?, ?, datetime('now'), ?)`,
            userId, courseId, course.price
        );

        return await getDb().get(
            `SELECT uc.*, c.title, c.description, c.video_url, c.image_url 
             FROM ${TABLE_USER_COURSES} uc 
             JOIN ${TABLE_COURSES} c ON uc.course_id = c.id 
             WHERE uc.id = ?`,
            result.lastID
        );
    },

    // Получить курсы пользователя
    getUserCourses: async (userId) => await getDb().all(
        `SELECT c.*, uc.purchased_at 
         FROM ${TABLE_COURSES} c 
         JOIN ${TABLE_USER_COURSES} uc ON c.id = uc.course_id 
         WHERE uc.user_id = ? 
         ORDER BY uc.purchased_at DESC`,
        userId
    ),

    // Проверить доступ пользователя к курсу
    hasCourseAccess: async (userId, courseId) => await getDb().get(
        `SELECT * FROM ${TABLE_USER_COURSES} WHERE user_id = ? AND course_id = ?`,
        userId, courseId
    )
};