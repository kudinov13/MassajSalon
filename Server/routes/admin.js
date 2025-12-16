// routes/admin.js
const express = require('express');
const { 
    getUsers, 
    updateUserRole, 
    getUserById,
    addUser,
    getUserByLogin
} = require("../db/users");
const { requireAdmin } = require("../middleware/auth");
const adminRouter = express.Router();

// Проверить права администратора
adminRouter.get("/check", requireAdmin, async (req, res) => {
    try {
        const user = await getUserById(req.userId);
        res.status(200).json({
            isAdmin: true,
            user: {
                id: user.id,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при проверке прав",
            error: error.message
        });
    }
});

// Получить всех пользователей
adminRouter.get("/users", requireAdmin, async (req, res) => {
    try {
        const users = await getUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении пользователей",
            error: error.message
        });
    }
});

// Получить пользователя по ID
adminRouter.get("/users/:id", requireAdmin, async (req, res) => {
    try {
        const user = await getUserById(req.params.id);
        if (!user) {
            return res.status(404).json({
                message: "Пользователь не найден"
            });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении пользователя",
            error: error.message
        });
    }
});

// Создать нового пользователя (админ может создавать пользователей с любой ролью)
adminRouter.post("/users", requireAdmin, async (req, res) => {
    try {
        const { login, password, name, email, phone, role = 'client' } = req.body;
        
        if (!login || !password) {
            return res.status(400).json({
                message: "Логин и пароль обязательны"
            });
        }

        // Проверяем, нет ли уже пользователя с таким логином
        const existingUser = await getUserByLogin(login);
        if (existingUser) {
            return res.status(400).json({
                message: "Пользователь с таким логином уже существует"
            });
        }

        // Проверяем допустимые роли
        const validRoles = ['client', 'manager', 'admin'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                message: "Недопустимая роль. Разрешены: client, manager, admin"
            });
        }

        const newUser = await addUser(login, password, { 
            name, 
            email, 
            phone,
            role 
        });

        res.status(201).json({
            message: "Пользователь успешно создан",
            user: newUser
        });
    } catch (error) {
        console.error('Ошибка создания пользователя:', error);
        res.status(500).json({ 
            message: 'Ошибка сервера при создании пользователя',
            error: error.message
        });
    }
});

// Изменить роль пользователя
adminRouter.put("/users/:id/role", requireAdmin, async (req, res) => {
    try {
        const userId = req.params.id;
        const { role } = req.body;
        
        if (!role) {
            return res.status(400).json({
                message: "Роль обязательна"
            });
        }
        
        // Проверяем допустимые роли
        const validRoles = ['client', 'manager', 'admin'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                message: "Недопустимая роль. Разрешены: client, manager, admin"
            });
        }
        
        // Нельзя изменить роль самого себя на не-админа если ты единственный админ
        if (userId.toString() === req.userId.toString() && role !== 'admin') {
            const { getDb } = require("../db/db");
            const adminCount = await getDb().get(
                "SELECT COUNT(*) as count FROM users WHERE role = 'admin'"
            );
            
            if (adminCount.count <= 1) {
                return res.status(400).json({
                    message: "Нельзя удалить последнего администратора"
                });
            }
        }
        
        const updatedUser = await updateUserRole(userId, role);
        
        res.status(200).json({
            message: "Роль пользователя обновлена",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при обновлении роли",
            error: error.message
        });
    }
});

// Обновить данные пользователя
adminRouter.put("/users/:id", requireAdmin, async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email, phone } = req.body;
        
        const { updateUser } = require("../db/users");
        const updatedUser = await updateUser(userId, { name, email, phone });
        
        res.status(200).json({
            message: "Данные пользователя обновлены",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при обновлении данных пользователя",
            error: error.message
        });
    }
});

// Получить статистику
adminRouter.get("/stats", requireAdmin, async (req, res) => {
    try {
        const { getDb } = require("../db/db");
        
        const [
            usersCount,
            activeCourses,
            pendingAppointments,
            totalPurchases
        ] = await Promise.all([
            getDb().get("SELECT COUNT(*) as count FROM users"),
            getDb().get("SELECT COUNT(*) as count FROM courses WHERE is_published = 1"),
            getDb().get("SELECT COUNT(*) as count FROM massage_appointments WHERE status = 'pending'"),
            getDb().get("SELECT COUNT(*) as count FROM user_courses")
        ]);
        
        res.status(200).json({
            users: usersCount.count,
            activeCourses: activeCourses.count,
            pendingAppointments: pendingAppointments.count,
            totalPurchases: totalPurchases.count,
            roles: await getDb().all("SELECT role, COUNT(*) as count FROM users GROUP BY role")
        });
    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении статистики",
            error: error.message
        });
    }
});

module.exports = adminRouter;