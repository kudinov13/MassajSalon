// db.js - Инициализация и предзаполнение базы данных
const fs = require('fs').promises;
const path = require('path');

const DB_FILE = path.join(__dirname, 'massage_salon.db.json');

// SQL-подобные операции для работы с JSON файлом
class JSONDatabase {
    constructor() {
        this.data = {
            services: [],
            courses: [],
            appointments: [],
            clients: []
        };
    }

    async init() {
        try {
            await fs.access(DB_FILE);
            const fileData = await fs.readFile(DB_FILE, 'utf8');
            this.data = JSON.parse(fileData);
        } catch (error) {
            await this.createTables();
            await this.seedData();
        }
    }

    // Создание "таблиц" (структуры данных)
    async createTables() {
        this.data = {
            services: [],
            courses: [],
            appointments: [],
            clients: []
        };
        await this.save();
    }

    // Предзаполнение данными
    async seedData() {
        // SQL: INSERT INTO services (name, price, duration, category) VALUES (...)
        this.data.services = [
            { id: 1, name: "Расслабляющий массаж спины", price: 2500, duration: 60, category: "Классический" },
            { id: 2, name: "Лечебный массаж", price: 3000, duration: 60, category: "Медицинский" },
            { id: 3, name: "Спортивный массаж", price: 2800, duration: 45, category: "Спортивный" },
            { id: 4, name: "Антицеллюлитный массаж", price: 3200, duration: 60, category: "Косметический" },
            { id: 5, name: "Тайский массаж", price: 3500, duration: 90, category: "Восточный" }
        ];

        // SQL: INSERT INTO courses (name, price, duration, level, description) VALUES (...)
        this.data.courses = [
            { 
                id: 1, 
                name: "Основы самомассажа", 
                price: 5000, 
                duration: "2 недели", 
                level: "Начальный",
                description: "Научитесь базовым техникам самомассажа для ежедневного применения"
            },
            { 
                id: 2, 
                name: "Профессиональный самомассаж", 
                price: 8000, 
                duration: "4 недели", 
                level: "Продвинутый",
                description: "Углубленное изучение техник самомассажа для профессионального использования"
            },
            { 
                id: 3, 
                name: "Самомассаж для снятия стресса", 
                price: 6000, 
                duration: "3 недели", 
                level: "Начальный",
                description: "Специализированные техники для релаксации и снятия напряжения"
            },
            { 
                id: 4, 
                name: "Самомассаж лица и шеи", 
                price: 4500, 
                duration: "2 недели", 
                level: "Начальный",
                description: "Техники для улучшения состояния кожи и снятия напряжения в области лица и шеи"
            }
        ];

        // SQL: INSERT INTO clients (name, phone, email, registration_date) VALUES (...)
        this.data.clients = [
            { 
                id: 1, 
                name: "Иванова Мария", 
                phone: "+7-911-123-45-67", 
                email: "maria@example.com",
                registration_date: new Date().toISOString()
            },
            { 
                id: 2, 
                name: "Петров Алексей", 
                phone: "+7-912-345-67-89", 
                email: "alex@example.com",
                registration_date: new Date().toISOString()
            }
        ];

        await this.save();
    }

    // SELECT * FROM table
    selectAll(table) {
        return this.data[table] || [];
    }

    // SELECT * FROM table WHERE condition
    selectWhere(table, condition) {
        const items = this.data[table] || [];
        return items.filter(condition);
    }

    // INSERT INTO table (fields) VALUES (values)
    insert(table, item) {
        if (!this.data[table]) this.data[table] = [];
        const newId = this.data[table].length > 0 
            ? Math.max(...this.data[table].map(i => i.id)) + 1 
            : 1;
        const newItem = { id: newId, ...item };
        this.data[table].push(newItem);
        return newItem;
    }

    // UPDATE table SET fields WHERE condition
    update(table, condition, updates) {
        const items = this.data[table] || [];
        let updatedCount = 0;
        
        items.forEach(item => {
            if (condition(item)) {
                Object.assign(item, updates);
                updatedCount++;
            }
        });
        
        return updatedCount;
    }

    // DELETE FROM table WHERE condition
    delete(table, condition) {
        if (!this.data[table]) return 0;
        const initialLength = this.data[table].length;
        this.data[table] = this.data[table].filter(item => !condition(item));
        return initialLength - this.data[table].length;
    }

    async save() {
        await fs.writeFile(DB_FILE, JSON.stringify(this.data, null, 2));
    }

    // Пример SQL-запросов для отчетов
    async generateReports() {
        const reports = {
            // SQL: SELECT COUNT(*) as total_appointments FROM appointments
            totalAppointments: this.data.appointments.length,

            // SQL: SELECT SUM(price) as total_revenue FROM services WHERE id IN (SELECT service_id FROM appointments)
            totalRevenue: this.data.appointments.reduce((sum, appointment) => {
                const service = this.data.services.find(s => s.name === appointment.serviceType);
                return sum + (service ? service.price : 0);
            }, 0),

            // SQL: SELECT serviceType, COUNT(*) as count FROM appointments GROUP BY serviceType
            appointmentsByService: this.data.appointments.reduce((acc, appointment) => {
                acc[appointment.serviceType] = (acc[appointment.serviceType] || 0) + 1;
                return acc;
            }, {}),

            // SQL: SELECT level, COUNT(*) as count FROM courses GROUP BY level
            coursesByLevel: this.data.courses.reduce((acc, course) => {
                acc[course.level] = (acc[course.level] || 0) + 1;
                return acc;
            }, {})
        };

        return reports;
    }
}

// Экспорт базы данных
const db = new JSONDatabase();

module.exports = {
    db,
    JSONDatabase
};