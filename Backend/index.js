const http = require('http');
const app = require('./app');
const { port } = require('./config/keys');

// Create HTTP server
const server = http.createServer(app);

//listen server
server.listen(port, () => console.log(`Server is Runnong on Port ${port}`) );