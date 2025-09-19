const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

io.on('connection', (socket) => {
  console.log('Client connected');
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

function broadcastFeatureUpdate(featureId, newStatus) {
  io.emit('feature-status-update', { featureId, newStatus });
}

module.exports = { server, broadcastFeatureUpdate };
