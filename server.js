const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

const pages = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html'
};

function sendFile(res, filePath, contentType, status) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 - Internal Server Error');
      return;
    }
    res.writeHead(status, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);

  const url = req.url.split('?')[0];

  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET' });
    res.end('405 - Method Not Allowed');
  } else if (url === '/style.css') {
    sendFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css; charset=utf-8', 200);
  } else if (pages[url]) {
    sendFile(res, path.join(__dirname, 'views', pages[url]), 'text/html; charset=utf-8', 200);
  } else {
    sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html; charset=utf-8', 404);
  }
});

server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
