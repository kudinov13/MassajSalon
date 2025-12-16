// db/index.js
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const md5 = require('md5');

let db;

const initDb = async () => {
    // открываем базу данных
    if (!db) {
        db = await open({
            filename: 'harmonyspa.db',
            driver: sqlite3.Database
        });
    }

    // Таблица пользователей
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            login TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            name TEXT,
            email TEXT,
            phone TEXT,
            role TEXT DEFAULT 'client',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

    // Таблица токенов
    await db.exec(`
        CREATE TABLE IF NOT EXISTS tokens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            token TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (userId) REFERENCES users (id)
        )`);

    // Таблица видов массажа
    await db.exec(`
        CREATE TABLE IF NOT EXISTS massage_types (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            duration INTEGER,
            price DECIMAL(10,2),
            image_url TEXT,
            is_active BOOLEAN DEFAULT 1
        )`);

    // Таблица психологов
    await db.exec(`
        CREATE TABLE IF NOT EXISTS psychologists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            specialization TEXT,
            description TEXT,
            experience INTEGER,
            price_per_session DECIMAL(10,2),
            image_url TEXT,
            is_active BOOLEAN DEFAULT 1
        )`);

    // Таблица курсов
    await db.exec(`
        CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            category TEXT,
            price DECIMAL(10,2),
            duration TEXT,
            video_url TEXT,
            image_url TEXT,
            is_published BOOLEAN DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

    // Таблица записей на массаж
    await db.exec(`
        CREATE TABLE IF NOT EXISTS massage_appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            massage_type_id INTEGER NOT NULL,
            appointment_date DATETIME NOT NULL,
            status TEXT DEFAULT 'pending',
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (massage_type_id) REFERENCES massage_types (id)
        )`);

    // Таблица консультаций с психологом
    await db.exec(`
        CREATE TABLE IF NOT EXISTS psychologist_sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            psychologist_id INTEGER NOT NULL,
            session_date DATETIME NOT NULL,
            status TEXT DEFAULT 'pending',
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (psychologist_id) REFERENCES psychologists (id)
        )`);

    // Таблица пользователей курсов
    await db.exec(`
        CREATE TABLE IF NOT EXISTS user_courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            course_id INTEGER NOT NULL,
            purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            purchase_price DECIMAL(10,2),
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (course_id) REFERENCES courses (id),
            UNIQUE(user_id, course_id)
        )`);

    // Добавляем администратора по умолчанию
    try {
        const adminExists = await db.get(
            "SELECT id FROM users WHERE login = 'admin@harmonyspa.ru'"
        );
        
        if (!adminExists) {
            await db.run(
                `INSERT INTO users (login, password, name, email, role) 
                 VALUES (?, ?, ?, ?, ?)`,
                'admin@harmonyspa.ru', 
                md5('Admin123!'), 
                'Администратор', 
                'admin@harmonyspa.ru', 
                'admin'
            );
            console.log('👑 Администратор создан: admin@harmonyspa.ru / Admin123!');
        }
        
        // Добавляем тестовых пользователей
        const testUsers = [
            ['client@harmonyspa.ru', 'Client123!', 'Иван Иванов', 'client@harmonyspa.ru', 'client'],
            ['manager@harmonyspa.ru', 'Manager123!', 'Петр Петров', 'manager@harmonyspa.ru', 'manager']
        ];
        
        for (const [login, password, name, email, role] of testUsers) {
            const userExists = await db.get(
                "SELECT id FROM users WHERE login = ?",
                login
            );
            
            if (!userExists) {
                await db.run(
                    `INSERT INTO users (login, password, name, email, role) 
                     VALUES (?, ?, ?, ?, ?)`,
                    login, md5(password), name, email, role
                );
                console.log(`👤 Тестовый пользователь создан: ${login} / ${password}`);
            }
        }
        
    } catch (error) {
        console.error('Ошибка при создании тестовых пользователей:', error);
    }

    console.log('✅ Все таблицы созданы успешно');
};

const getDb = () => db;

module.exports = {
    initDb,
    getDb
};