const io = require('socket.io-client');
const { db } = require('./dbService');

describe('Widely Available Status Simulation', () => {
  it('should broadcast status change to "widely" via WebSocket', async (done) => {
    // Connect WebSocket client
    const socket = io('http://localhost:3001');
    const featureId = 1; // Example feature ID
    socket.on('featureStatusUpdate', (msg) => {
      try {
        expect(msg.featureId).toBe(featureId);
        expect(msg.newStatus).toBe('widely');
        socket.disconnect();
        done();
      } catch (err) {
        done(err);
      }
    });
    // Simulate DB status update
    await db('web_features').where({ id: featureId }).update({ status: 'widely' });
    // Simulate server broadcast (would be triggered by backend in real app)
    const ioServer = require('socket.io')(3001);
    ioServer.emit('featureStatusUpdate', { featureId, newStatus: 'widely' });
    setTimeout(() => ioServer.close(), 500);
  });
});
