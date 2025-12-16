// db/users.js
const { getDb } = require("./db");
const md5 = require('md5');

const TABLE_NAME = "users";

module.exports = {
    TABLE_NAME,
    
    // Создать пользователя с ролью
    addUser: async (login, password, userData = {}) => {
        const newUser = {
            login,
            password: md5(password),
            name: userData.name || '',
            email: userData.email || '',
            phone: userData.phone || '',
            role: userData.role || 'client' // По умолчанию 'client'
        };
        
        const result = await getDb().run(
            `INSERT INTO ${TABLE_NAME} (login, password, name, email, phone, role) VALUES (?, ?, ?, ?, ?, ?)`,
            newUser.login, newUser.password, newUser.name, newUser.email, newUser.phone, newUser.role
        );
        newUser.id = result.lastID;
        
        // Убираем пароль из ответа
        delete newUser.password;
        return newUser;
    },
    
    // Получить всех пользователей (для админа)
    getUsers: async () => await getDb().all(
        `SELECT id, login, name, email, phone, role, created_at FROM ${TABLE_NAME} ORDER BY created_at DESC`
    ),
    
    // Получить пользователя по логину
    getUserByLogin: async (login) => {
        const user = await getDb().get(
            `SELECT * FROM ${TABLE_NAME} WHERE login = ?`, 
            login
        );
        return user;
    },
    
    // Получить пользователя по ID
    getUserById: async (id) => {
        const user = await getDb().get(
            `SELECT id, login, name, email, phone, role, created_at FROM ${TABLE_NAME} WHERE id = ?`, 
            id
        );
        return user;
    },
    
    // Обновить данные пользователя
    updateUser: async (id, userData) => {
        const { name, email, phone } = userData;
        
        await getDb().run(
            `UPDATE ${TABLE_NAME} SET name = ?, email = ?, phone = ? WHERE id = ?`,
            name, email, phone, id
        );
        
        return await getUserById(id);
    },
    
    // Изменить роль пользователя (для админа)
    updateUserRole: async (id, role) => {
        await getDb().run(
            `UPDATE ${TABLE_NAME} SET role = ? WHERE id = ?`,
            role, id
        );
        
        return await getUserById(id);
    },
    
    // Проверить, является ли пользователь администратором
    isAdmin: async (userId) => {
        const user = await getDb().get(
            `SELECT role FROM ${TABLE_NAME} WHERE id = ?`,
            userId
        );
        
        return user?.role === 'admin';
    },
    
    // Проверить пароль пользователя
    verifyPassword: async (userId, password) => {
        const user = await getDb().get(
            `SELECT password FROM ${TABLE_NAME} WHERE id = ?`,
            userId
        );
        
        return user?.password === md5(password);
    }
};