const { getDb } = require("./db");
const md5 = require('md5');

const TABLE_NAME = "users";


module.exports = {
    TABLE_NAME,
    addUser: async (login, password, userData = {}) => {
        const newUser = {
            login,
            password: md5(password),
            name: userData.name || '',
            email: userData.email || '',
            phone: userData.phone || ''
        };
        const result = await getDb().run(
            `INSERT INTO ${TABLE_NAME} (login, password, name, email, phone) VALUES (?, ?, ?, ?, ?)`,
            newUser.login, newUser.password, newUser.name, newUser.email, newUser.phone
        );
        newUser.id = result.lastID;
        return newUser;
    },
    getUsers: async () => await getDb().all(`SELECT id, login, name, email, phone, created_at FROM ${TABLE_NAME}`),
    getUserByLogin: async (login) => await getDb().get(`SELECT * FROM ${TABLE_NAME} WHERE login = ?`, login),
    getUserById: async (id) => await getDb().get(`SELECT id, login, name, email, phone, created_at FROM ${TABLE_NAME} WHERE id = ?`, id),
    updateUser: async (id, userData) => {
        const { name, email, phone } = userData;
        await getDb().run(
            `UPDATE ${TABLE_NAME} SET name = ?, email = ?, phone = ? WHERE id = ?`,
            name, email, phone, id
        );
        return await getDb().get(`SELECT id, login, name, email, phone, created_at FROM ${TABLE_NAME} WHERE id = ?`, id);
    }
};