const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const url = require('url');

const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Инициализация файла данных
async function initializeDataFile() {
    try {
        await fs.access(DATA_FILE);
        console.log('Файл данных уже существует');
    } catch (error) {
        console.log('Создание файла данных...');
        const initialData = {
            services: [
                { id: 1, name: "Расслабляющий массаж спины", price: 2500, duration: 60, category: "Классический" },
                { id: 2, name: "Лечебный массаж", price: 3000, duration: 60, category: "Медицинский" },
                { id: 3, name: "Спортивный массаж", price: 2800, duration: 45, category: "Спортивный" },
                { id: 4, name: "Антицеллюлитный массаж", price: 3200, duration: 60, category: "Косметический" },
                { id: 5, name: "Тайский массаж", price: 3500, duration: 90, category: "Восточный" }
            ],
            courses: [
                { id: 1, name: "Основы самомассажа", price: 5000, duration: "2 недели", level: "Начальный", description: "Научитесь базовым техникам самомассажа для ежедневного применения" },
                { id: 2, name: "Профессиональный самомассаж", price: 8000, duration: "4 недели", level: "Продвинутый", description: "Углубленное изучение техник самомассажа для профессионального использования" },
                { id: 3, name: "Самомассаж для снятия стресса", price: 6000, duration: "3 недели", level: "Начальный", description: "Специализированные техники для релаксации и снятия напряжения" },
                { id: 4, name: "Самомассаж лица и шеи", price: 4500, duration: "2 недели", level: "Начальный", description: "Техники для улучшения состояния кожи и снятия напряжения в области лица и шеи" }
            ],
            appointments: [],
            clients: []
        };
        await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2));
        console.log('Файл данных создан успешно');
    }
}

// Чтение данных из файла
async function readData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Ошибка чтения данных:', error);
        throw new Error('Ошибка чтения данных');
    }
}

// Запись данных в файл
async function writeData(data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Ошибка записи данных:', error);
        throw new Error('Ошибка записи данных');
    }
}

// Отправка HTML файла
async function sendHtmlFile(res, filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf8');
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });
        res.end(content);
    } catch (error) {
        console.error('Ошибка чтения HTML файла:', error);
        res.writeHead(404, { 
            'Content-Type': 'text/html; charset=utf-8' 
        });
        res.end(`
            <html>
                <head><title>Ошибка 404</title></head>
                <body>
                    <h1>Файл не найден</h1>
                    <p>Файл ${path.basename(filePath)} не существует</p>
                </body>
            </html>
        `);
    }
}

// Отправка статических файлов
async function serveStaticFile(res, filePath) {
    try {
        const content = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        
        const contentTypes = {
            '.html': 'text/html; charset=utf-8',
            '.css': 'text/css; charset=utf-8',
            '.js': 'application/javascript; charset=utf-8',
            '.json': 'application/json',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.gif': 'image/gif',
            '.ico': 'image/x-icon'
        };
        
        const contentType = contentTypes[ext] || 'text/plain';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    } catch (error) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Файл не найден</h1>');
    }
}

// Обработка GET запросов
async function handleGetRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    console.log('GET запрос:', pathname);
    
    try {
        // Главная страница
        if (pathname === '/' || pathname === '/index.html') {
            await sendHtmlFile(res, path.join(__dirname, 'index.html'));
            return;
        }
        
        // API endpoints
        if (pathname.startsWith('/api/')) {
            const data = await readData();
            
            if (pathname === '/api/services') {
                sendResponse(res, 200, data.services);
            } else if (pathname === '/api/courses') {
                sendResponse(res, 200, data.courses);
            } else if (pathname === '/api/appointments') {
                sendResponse(res, 200, data.appointments);
            } else if (pathname === '/api/clients') {
                sendResponse(res, 200, data.clients);
            } else if (pathname.startsWith('/api/services/')) {
                const id = parseInt(pathname.split('/')[3]);
                const service = data.services.find(s => s.id === id);
                if (service) {
                    sendResponse(res, 200, service);
                } else {
                    sendResponse(res, 404, { error: 'Услуга не найдена' });
                }
            } else {
                sendResponse(res, 404, { error: 'API endpoint не найден' });
            }
            return;
        }
        
        // Статические файлы
        const filePath = path.join(__dirname, pathname);
        await serveStaticFile(res, filePath);
        
    } catch (error) {
        console.error('Ошибка обработки GET запроса:', error);
        sendResponse(res, 500, { error: 'Внутренняя ошибка сервера' });
    }
}

// Обработка POST запросов
async function handlePostRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    console.log('POST запрос:', pathname);
    
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });
    
    req.on('end', async () => {
        try {
            const data = await readData();
            let postData;
            
            try {
                postData = JSON.parse(body);
            } catch (parseError) {
                sendResponse(res, 400, { error: 'Неверный формат JSON' });
                return;
            }
            
            if (pathname === '/api/appointments') {
                // Валидация данных
                if (!postData.clientName || !postData.phone || !postData.email || !postData.serviceType || !postData.date || !postData.time) {
                    sendResponse(res, 400, { error: 'Не все обязательные поля заполнены' });
                    return;
                }
                
                const newAppointment = {
                    id: data.appointments.length > 0 ? Math.max(...data.appointments.map(a => a.id)) + 1 : 1,
                    ...postData,
                    createdAt: new Date().toISOString(),
                    status: 'pending'
                };
                
                data.appointments.push(newAppointment);
                await writeData(data);
                sendResponse(res, 201, { 
                    message: 'Запись успешно создана', 
                    appointment: newAppointment 
                });
                
            } else if (pathname === '/api/services') {
                const newService = {
                    id: data.services.length > 0 ? Math.max(...data.services.map(s => s.id)) + 1 : 1,
                    ...postData
                };
                data.services.push(newService);
                await writeData(data);
                sendResponse(res, 201, newService);
                
            } else if (pathname === '/api/courses') {
                const newCourse = {
                    id: data.courses.length > 0 ? Math.max(...data.courses.map(c => c.id)) + 1 : 1,
                    ...postData
                };
                data.courses.push(newCourse);
                await writeData(data);
                sendResponse(res, 201, newCourse);
                
            } else {
                sendResponse(res, 404, { error: 'Ресурс не найден' });
            }
        } catch (error) {
            console.error('Ошибка обработки POST запроса:', error);
            sendResponse(res, 500, { error: 'Внутренняя ошибка сервера' });
        }
    });
}

// Универсальная функция отправки ответа
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end(JSON.stringify(data, null, 2));
}

// Основной обработчик запросов
const server = http.createServer(async (req, res) => {
    // Логирование запроса
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    
    // Обработка CORS preflight
    if (req.method === 'OPTIONS') {
        sendResponse(res, 200, {});
        return;
    }
    
    try {
        if (req.method === 'GET') {
            await handleGetRequest(req, res);
        } else if (req.method === 'POST') {
            await handlePostRequest(req, res);
        } else {
            sendResponse(res, 405, { error: 'Метод не поддерживается' });
        }
    } catch (error) {
        console.error('Необработанная ошибка сервера:', error);
        sendResponse(res, 500, { error: 'Внутренняя ошибка сервера' });
    }
});

// Запуск сервера
async function startServer() {
    try {
        await initializeDataFile();
        server.listen(PORT, 'localhost', () => {
            console.log('='.repeat(50));
            console.log('🚀 Сервер массажного салона запущен!');
            console.log(`📍 Доступен по адресу: http://localhost:${PORT}`);
            console.log('='.repeat(50));
        });
    } catch (error) {
        console.error('Ошибка запуска сервера:', error);
        process.exit(1);
    }
}

// Обработка graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Сервер останавливается...');
    server.close(() => {
        console.log('✅ Сервер остановлен');
        process.exit(0);
    });
});

// Запуск приложения
startServer();