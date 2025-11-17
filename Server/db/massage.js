const { getDb } = require("./db");

const TABLE_MASSAGE_TYPES = "massage_types";
const TABLE_APPOINTMENTS = "massage_appointments";

module.exports = {
    // Получить все активные виды массажа
    getMassageTypes: async () => await getDb().all(
        `SELECT * FROM ${TABLE_MASSAGE_TYPES} WHERE is_active = 1`
    ),

    // Добавить запись на массаж
    addMassageAppointment: async (userId, massageTypeId, appointmentDate, notes = '') => {
        const result = await getDb().run(
            `INSERT INTO ${TABLE_APPOINTMENTS} (user_id, massage_type_id, appointment_date, notes) VALUES (?, ?, ?, ?)`,
            userId, massageTypeId, appointmentDate, notes
        );
        
        return await getDb().get(
            `SELECT ma.*, mt.name as massage_name, mt.duration, mt.price 
             FROM ${TABLE_APPOINTMENTS} ma 
             JOIN ${TABLE_MASSAGE_TYPES} mt ON ma.massage_type_id = mt.id 
             WHERE ma.id = ?`,
            result.lastID
        );
    },

    // Получить записи пользователя
    getUserAppointments: async (userId) => await getDb().all(
        `SELECT ma.*, mt.name as massage_name, mt.duration, mt.price 
         FROM ${TABLE_APPOINTMENTS} ma 
         JOIN ${TABLE_MASSAGE_TYPES} mt ON ma.massage_type_id = mt.id 
         WHERE ma.user_id = ? 
         ORDER BY ma.appointment_date DESC`,
        userId
    ),

    // Получить тип массажа по ID
    getMassageTypeById: async (id) => await getDb().get(
        `SELECT * FROM ${TABLE_MASSAGE_TYPES} WHERE id = ?`,
        id
    )
};