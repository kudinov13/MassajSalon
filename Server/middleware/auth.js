// middleware/auth.js
const { getUserIdByToken } = require("../db/tokens");
const { isAdmin } = require("../db/users");

// Проверка авторизации
const requireAuth = async (req, res, next) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }
    
    req.userId = userId;
    next();
};

// Проверка роли администратора
const requireAdmin = async (req, res, next) => {
    const token = req.cookies.token;
    const userId = await getUserIdByToken(token);
    
    if (!userId) {
        return res.status(401).json({
            message: "Пользователь не авторизован"
        });
    }
    
    const admin = await isAdmin(userId);
    if (!admin) {
        return res.status(403).json({
            message: "Требуются права администратора"
        });
    }
    
    req.userId = userId;
    next();
};

module.exports = {
    requireAuth,
    requireAdmin
};