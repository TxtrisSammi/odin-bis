const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    let path = '';

    if (req.url === '/') {
        path = 'index.html';
    } else if (req.url === '/about') {
        path = 'about.html';
    } else if (req.url === '/contact-me') {
        path = 'contact.html';
    } else {
        path = '404.html';
    }

    fs.readFile(path, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end('Server Error');
        } else {
            const statusCode = path === '404.html' ? 404 : 200;
            res.writeHead(statusCode, { 'Content-Type': 'text/html' });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});