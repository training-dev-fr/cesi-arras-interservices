const http = require('http');
const app = require('./app');
const {initSocket} = require('./socketManager');

const PORT = 3000;

const server = http.createServer(app);
initSocket(server);

server.on('listening', () => {
    console.log(`Server started on port ${PORT}`);
});

server.listen(PORT,'0.0.0.0');