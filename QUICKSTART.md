# Quick Start Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Start Backend Server (Signaling)

You need a Socket.IO server for signaling. Use the provided example:

```bash
# Install socket.io if not already installed
npm install socket.io

# Run the server
node server-example.js
```

The server will start on `http://localhost:5000`

## 3. Start Frontend

In a new terminal:

```bash
npm run dev
```

The app will start on `http://localhost:3000`

## 4. Test the Application

1. Open `http://localhost:3000` in your browser
2. Click "Create New Room" - this generates a room ID
3. Open another browser window/tab (or use incognito mode)
4. Enter the same room ID and click "Join Room"
5. Grant camera/microphone permissions in both windows
6. You should see both video streams!

## 5. Explore Features

- **Media Controls**: Toggle mic, camera, screen share
- **Network Stats**: Click "📊 Network Stats" button to see real-time metrics
- **Networking Concepts**: Click "📚 Networking Concepts" to learn about WebRTC

## Troubleshooting

### "Failed to connect to signaling server"
- Make sure the backend server is running on port 5000
- Check that `server-example.js` is running

### "No video/audio"
- Check browser permissions (camera/microphone)
- Make sure both peers have granted permissions
- Check browser console for errors

### "Connection fails"
- Try testing on the same network first
- Check firewall settings
- Ensure STUN server is accessible

## Environment Variables (Optional)

Create a `.env` file in the root directory:

```
VITE_SOCKET_URL=http://localhost:5000
```

This allows you to change the signaling server URL without modifying code.

