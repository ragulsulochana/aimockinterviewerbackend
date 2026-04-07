// Socket handlers for real-time interview features
module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('join-interview', (interviewId) => {
      socket.join(`interview:${interviewId}`);
      socket.emit('joined', { interviewId, message: 'Joined interview room' });
    });

    socket.on('answer-submitted', (data) => {
      // Broadcast answer evaluation to interview room
      socket.to(`interview:${data.interviewId}`).emit('answer-feedback', data);
    });

    socket.on('face-warning', (data) => {
      // Broadcast face warnings
      socket.to(`interview:${data.interviewId}`).emit('face-warning', data);
    });
  });
};
