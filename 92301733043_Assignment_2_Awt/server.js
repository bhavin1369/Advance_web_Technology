const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

/**
 * Helper to serve static files
 * @param {string} filePath - Absolute path to the file
 * @param {string} contentType - MIME type
 * @param {http.ServerResponse} res - Response object
 */
const serveFile = (filePath, contentType, res) => {
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 - File Not Found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });
};

const server = http.createServer((req, res) => {
    const url = req.url;
    const ext = path.extname(url);

    // Serve HTML pages
    if (url === '/' || url === '/dashboard') {
        serveFile(path.join(__dirname, 'dashboard.html'), 'text/html', res);
    } else if (url === '/about') {
        serveFile(path.join(__dirname, 'about.html'), 'text/html', res);
    } 
    // Serve Images
    else if (ext === '.png') {
        const imagePath = path.join(__dirname, url);
        serveFile(imagePath, 'image/png', res);
    } 
    else if (ext === '.jpg' || ext === '.jpeg') {
        const imagePath = path.join(__dirname, url);
        serveFile(imagePath, 'image/jpeg', res);
    }
    else {
        // 404 Page
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
            <div style="background: #050505; color: white; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: sans-serif;">
                <h1 style="font-size: 5rem; margin-bottom: 0;">404</h1>
                <p style="color: #a0a0a0;">Page Not Found</p>
                <a href="/" style="margin-top: 20px; color: #833ab4; text-decoration: none; font-weight: bold;">Back to Dashboard</a>
            </div>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`\n🚀 Nexus Server running at http://localhost:${PORT}`);
    console.log(`📂 Serving Dashboard: http://localhost:${PORT}/`);
    console.log(`📂 Serving About Us:   http://localhost:${PORT}/about\n`);
    console.log('Press Ctrl+C to stop the server.');
});
