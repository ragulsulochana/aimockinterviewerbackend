require('dotenv').config();
const app = require('./app');
const http = require('http');
const socketIo = require('socket.io');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 8000;

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

const interviewSocket = require('./sockets/interviewSocket');
interviewSocket(io);

app.set('io', io);

connectDB();

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.IO ready for real-time connections`);
});
