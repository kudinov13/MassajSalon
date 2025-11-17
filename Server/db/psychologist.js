const { getDb } = require("./db");

const TABLE_PSYCHOLOGISTS = "psychologists";
const TABLE_SESSIONS = "psychologist_sessions";

module.exports = {
    // Получить всех активных психологов
    getPsychologists: async () => await getDb().all(
        `SELECT * FROM ${TABLE_PSYCHOLOGISTS} WHERE is_active = 1`
    ),

    // Добавить консультацию с психологом
    addPsychologistSession: async (userId, psychologistId, sessionDate, notes = '') => {
        const result = await getDb().run(
            `INSERT INTO ${TABLE_SESSIONS} (user_id, psychologist_id, session_date, notes) VALUES (?, ?, ?, ?)`,
            userId, psychologistId, sessionDate, notes
        );
        
        return await getDb().get(
            `SELECT ps.*, p.name as psychologist_name, p.specialization, p.price_per_session 
             FROM ${TABLE_SESSIONS} ps 
             JOIN ${TABLE_PSYCHOLOGISTS} p ON ps.psychologist_id = p.id 
             WHERE ps.id = ?`,
            result.lastID
        );
    },

    // Получить консультации пользователя
    getUserSessions: async (userId) => await getDb().all(
        `SELECT ps.*, p.name as psychologist_name, p.specialization, p.price_per_session 
         FROM ${TABLE_SESSIONS} ps 
         JOIN ${TABLE_PSYCHOLOGISTS} p ON ps.psychologist_id = p.id 
         WHERE ps.user_id = ? 
         ORDER BY ps.session_date DESC`,
        userId
    ),

    // Получить психолога по ID
    getPsychologistById: async (id) => await getDb().get(
        `SELECT * FROM ${TABLE_PSYCHOLOGISTS} WHERE id = ?`,
        id
    )
};