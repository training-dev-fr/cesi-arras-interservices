const http = require('http');
const app = require('./app');

const PORT = 3000;

const server = http.createServer(app);

server.on('listening', () => {
    console.log(`Server started on port ${PORT}`);
});

server.listen(PORT);