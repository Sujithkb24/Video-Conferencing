/**
 * Socket.IO Signaling Server Example
 * 
 * This is a minimal example of the backend server needed for signaling.
 * Install dependencies: npm install socket.io
 * Run: node server-example.js
 * 
 * Computer Networks Note:
 * This server ONLY handles signaling (SDP offers/answers, ICE candidates).
 * Media flows directly P2P between clients - this server never sees video/audio data.
 */

import { Server } from 'socket.io';

// Create Socket.IO server on port 5000
const io = new Server(5000, {
  cors: {
    origin: '*', // In production, specify your frontend URL
    methods: ['GET', 'POST']
  }
});

console.log('🚀 Signaling server running on http://localhost:5000');

io.on('connection', (socket) => {
  console.log(`[Signaling] Client connected: ${socket.id}`);

  // Handle room joining
  socket.on('join-room', (roomId) => {
    console.log(`[Signaling] ${socket.id} joined room: ${roomId}`);
    socket.join(roomId);
    
    // Notify other users in the room that a new user joined
    socket.to(roomId).emit('user-joined', socket.id);
  });

  // Forward SDP offer to other peers in the room
  socket.on('offer', (data) => {
    console.log(`[Signaling] Forwarding offer from ${socket.id} to room ${data.roomId}`);
    socket.to(data.roomId).emit('offer', data);
  });

  // Forward SDP answer to other peers in the room
  socket.on('answer', (data) => {
    console.log(`[Signaling] Forwarding answer from ${socket.id} to room ${data.roomId}`);
    socket.to(data.roomId).emit('answer', data);
  });

  // Forward ICE candidates to other peers in the room
  socket.on('ice-candidate', (data) => {
    console.log(`[Signaling] Forwarding ICE candidate from ${socket.id} to room ${data.roomId}`);
    socket.to(data.roomId).emit('ice-candidate', data);
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log(`[Signaling] Client disconnected: ${socket.id}`);
    // Notify other users that this user left
    socket.broadcast.emit('user-left');
  });
});

