const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.write('<html>');
        res.write('<head><title>Greeting Page</title></head>');
        res.write('<body>');
        res.write('<h1>Сервер працює</h1>');
        res.write('<form action="/create-user" method="POST">');
        res.write('<input type="text" name="username" placeholder="Введіть імя користувача">');
        res.write('<button type="submit">Надіслати</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    if (url === '/users') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.write('<html>');
        res.write('<head><title>Users List</title></head>');
        res.write('<body>');
        res.write('<h1>Список користувачів</h1>');
        res.write('<ul>');
        res.write('<li>User 1</li>');
        res.write('<li>User 2</li>');
        res.write('<li>User 3</li>');
        res.write('</ul>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    if (url === '/create-user' && method === 'POST') {
        const body = [];

        req.on('data', (chunk) => {
            body.push(chunk);
        });

        return req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            const username = parsedBody.split('=')[1];
            
            console.log(`Получен username: ${decodeURIComponent(username)}`);
            
            res.statusCode = 302;
            res.setHeader('Location', '/');
            return res.end();
        });
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html');
    res.write('<html><body><h1>Page not found</h1></body></html>');
    res.end();
});

server.listen(3000, () => {
    console.log('Сервер успешно запущен на http://localhost:3000');
});