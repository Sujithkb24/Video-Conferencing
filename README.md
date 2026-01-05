# Peer-to-Peer Video Conferencing Web Application

A Google Meet-like video conferencing web application built with React, WebRTC, and Socket.IO, designed as a Computer Networks academic project.

## 🎯 Project Overview

This application demonstrates key networking concepts including:
- **Peer-to-peer communication** - Media flows directly between peers
- **Signaling** - Session control via Socket.IO (WebSocket/TCP)
- **ICE candidate exchange** - Network path discovery
- **NAT traversal** - STUN server integration
- **Media packet flow** - Real-time video/audio over UDP
- **Network metrics** - RTT, bitrate, packet loss analysis

## 🧱 Tech Stack

### Frontend
- **React** (Vite) - UI framework
- **Tailwind CSS** - Styling
- **WebRTC APIs** - P2P video/audio
- **Socket.IO Client** - Signaling
- **Chart.js / React-Chartjs-2** - Network statistics visualization
- **React Router** - Navigation

### Backend (Required)
- **Node.js** with **Socket.IO Server**
- Used ONLY for signaling (no media relay)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Socket.IO signaling server (see Backend Setup)

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```env
VITE_SOCKET_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to `http://localhost:3000`

### Backend Setup

You need a Socket.IO server running for signaling. Here's a minimal example:

```javascript
// server.js
const io = require('socket.io')(5000, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit('user-joined', socket.id);
  });

  socket.on('offer', (data) => {
    socket.to(data.roomId).emit('offer', data);
  });

  socket.on('answer', (data) => {
    socket.to(data.roomId).emit('answer', data);
  });

  socket.on('ice-candidate', (data) => {
    socket.to(data.roomId).emit('ice-candidate', data);
  });

  socket.on('disconnect', () => {
    socket.broadcast.emit('user-left');
  });
});
```

Run the server:
```bash
node server.js
```

## 📁 Project Structure

```
src/
├── components/
│   ├── VideoGrid.jsx       # Video display grid
│   ├── VideoTile.jsx        # Individual video tile
│   ├── ControlBar.jsx       # Media controls
│   ├── RoomHeader.jsx       # Room info and status
│   ├── NetworkStats.jsx     # Network metrics visualization
│   └── NetworkingConcepts.jsx  # Educational content
├── hooks/
│   ├── useWebRTC.js         # WebRTC peer connection logic
│   └── useSocket.js         # Socket.IO signaling
├── pages/
│   ├── Home.jsx             # Landing page
│   └── Room.jsx             # Video conferencing room
├── utils/
│   ├── peerConfig.js        # WebRTC configuration
│   └── networkMetrics.js    # Stats parsing utilities
├── App.jsx                   # Main app component
└── main.jsx                  # Entry point
```

## 🔌 WebRTC Implementation

### Signaling Flow

1. User joins room → Socket emits `join-room`
2. Existing peer creates **Offer** (SDP)
3. New peer creates **Answer** (SDP)
4. ICE candidates exchanged
5. Peer connection established
6. Media streams flow directly P2P

### Peer Configuration

- **STUN Server**: `stun:stun.l.google.com:19302`
- **No TURN servers** (pure P2P for academic demonstration)

## 📊 Network Metrics

The application displays real-time network statistics:

- **RTT (Round Trip Time)**: Network latency in milliseconds
- **Packet Loss %**: Percentage of lost packets
- **Bitrate**: Data transfer rate in kbps
- **ICE Candidate Type**: Connection path (host/srflx/relay)
- **Connection State**: WebRTC connection status

### Connection Quality

- **Good**: RTT < 150ms, Packet Loss < 1%
- **Medium**: RTT < 300ms, Packet Loss < 5%
- **Poor**: Everything else

## 🎓 Computer Networks Concepts

The application includes an educational section explaining:

1. **WebRTC Architecture** - P2P communication model
2. **Signaling vs Media Path** - TCP vs UDP usage
3. **ICE Candidates** - Network path discovery
4. **STUN Servers** - NAT traversal
5. **NAT Traversal** - Connecting through firewalls
6. **P2P vs Server-Based** - Architecture comparison
7. **TCP vs UDP** - Protocol selection rationale
8. **Network Metrics** - Performance indicators

Access via the "📚 Networking Concepts" button in the room header.

## 🎨 UI Features

- **Dark theme** - Modern, professional design
- **Responsive layout** - Works on different screen sizes
- **Real-time stats** - Live network metrics visualization
- **Media controls** - Mic, camera, screen share, leave call
- **Room management** - Create/join rooms with room IDs

## 🧪 Testing

1. Open the app in two different browser windows/tabs
2. Create a room in one window
3. Join the same room in the second window
4. Grant camera/microphone permissions
5. Observe the P2P connection being established
6. Check network stats to see real-time metrics

## ⚠️ Important Notes

- **Media permissions required**: Browser will prompt for camera/microphone access
- **HTTPS recommended**: WebRTC requires HTTPS in production (or localhost for development)
- **Backend required**: Socket.IO server must be running for signaling
- **Same network testing**: For best results, test on the same network or use proper STUN/TURN setup

## 🐛 Troubleshooting

### No video/audio
- Check browser permissions
- Verify Socket.IO server is running
- Check browser console for errors

### Connection fails
- Ensure STUN server is accessible
- Check firewall settings
- Try on same network first

### Stats not showing
- Wait for peer connection to establish
- Check browser console for errors

## 📝 License

This project is created for academic/educational purposes.

## 👨‍💻 Development

Built with:
- React 18
- Vite 5
- Tailwind CSS 3
- Socket.IO Client 4
- Chart.js 4

---

**Computer Networks Academic Project**  
Demonstrating P2P communication, signaling, and NAT traversal with WebRTC

