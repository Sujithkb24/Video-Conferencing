# Testing Guide - How to Test the Video Conferencing App

## 🧪 Method 1: Test Locally on Your Laptop (Easiest)

You can test the app with **two browser windows** on the same computer. This is perfect for development and demonstration.

### Steps:

1. **Start the backend server:**
   ```bash
   node server-example.js
   ```
   You should see: `🚀 Signaling server running on http://localhost:5000`

2. **Start the frontend:**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

3. **Open two browser windows:**
   - **Window 1**: Open `http://localhost:3000` in Chrome/Edge
   - **Window 2**: Open `http://localhost:3000` in Firefox (or Chrome Incognito mode)

4. **Create and join a room:**
   - In **Window 1**: Click "Create New Room" → Note the Room ID (e.g., "ABC123")
   - In **Window 2**: Enter the same Room ID → Click "Join Room"
   - Grant camera/microphone permissions in both windows

5. **You should see:**
   - Your own video in both windows
   - The other window's video (which is also you, but from a different browser instance)
   - Network stats working
   - Connection established

### Why This Works:
- Each browser window acts as a separate "peer"
- WebRTC can establish connections between different browser instances on the same machine
- Perfect for testing P2P functionality without needing another person

---

## 🌐 Method 2: Share with Others (Deployment Options)

If you want others to join from different devices/networks, you need to deploy the app.

### Option A: Quick Testing with ngrok (Temporary Tunnel)

**ngrok** creates a public URL that tunnels to your localhost. Great for quick testing!

1. **Install ngrok:**
   - Download from: https://ngrok.com/download
   - Or: `npm install -g ngrok` (if you have npm)

2. **Start your servers:**
   ```bash
   # Terminal 1: Backend
   node server-example.js

   # Terminal 2: Frontend
   npm run dev
   ```

3. **Create tunnels:**
   ```bash
   # Terminal 3: Tunnel for frontend (port 3000)
   ngrok http 3000

   # Terminal 4: Tunnel for backend (port 5000)
   ngrok http 5000
   ```

4. **Update frontend to use ngrok backend URL:**
   - Copy the ngrok URL for port 5000 (e.g., `https://abc123.ngrok.io`)
   - Create `.env` file:
     ```
     VITE_SOCKET_URL=https://abc123.ngrok.io
     ```
   - Restart frontend: `npm run dev`

5. **Share the frontend ngrok URL:**
   - Copy the ngrok URL for port 3000 (e.g., `https://xyz789.ngrok.io`)
   - Share this URL with others
   - They can join using this URL

**Note:** Free ngrok URLs change each time you restart. For permanent URLs, use paid ngrok or deploy to a hosting service.

---

### Option B: Deploy to Free Hosting Services

#### Frontend Deployment (Vercel/Netlify)

**Vercel (Recommended):**
1. Install Vercel CLI: `npm i -g vercel`
2. In your project: `vercel`
3. Follow prompts
4. Add environment variable: `VITE_SOCKET_URL=your-backend-url`

**Netlify:**
1. Push code to GitHub
2. Go to netlify.com
3. Import your repository
4. Add environment variable: `VITE_SOCKET_URL=your-backend-url`

#### Backend Deployment (Railway/Render/Heroku)

**Railway (Easiest):**
1. Go to railway.app
2. New Project → Deploy from GitHub
3. Upload `server-example.js` and `package.json`
4. Set port: `PORT=5000`
5. Get the public URL and update frontend's `VITE_SOCKET_URL`

**Render:**
1. Go to render.com
2. New Web Service
3. Connect GitHub repo
4. Build command: (none needed)
5. Start command: `node server-example.js`
6. Get public URL

**Important:** Update your frontend's `.env` or environment variables with the backend URL!

---

### Option C: Use Your Public IP (Same Network Only)

If others are on the **same WiFi network**, you can use your local IP:

1. **Find your local IP:**
   - Windows: `ipconfig` → Look for "IPv4 Address" (e.g., 192.168.1.100)
   - Mac/Linux: `ifconfig` or `ip addr`

2. **Update frontend:**
   - Create `.env` file:
     ```
     VITE_SOCKET_URL=http://192.168.1.100:5000
     ```
   - Restart: `npm run dev`

3. **Share:**
   - Others on same network: `http://192.168.1.100:3000`

**Limitations:**
- Only works on same network
- May need to configure firewall
- Not accessible from internet

---

## ✅ Testing Checklist

### Local Testing (Two Windows):
- [ ] Backend server running
- [ ] Frontend running
- [ ] Two browser windows open
- [ ] Room created in Window 1
- [ ] Room joined in Window 2
- [ ] Camera/mic permissions granted
- [ ] Video streams visible in both windows
- [ ] Network stats showing data
- [ ] Controls working (mute, camera toggle)

### Remote Testing (With Others):
- [ ] Backend deployed/accessible
- [ ] Frontend deployed/accessible
- [ ] Environment variables set correctly
- [ ] Both users can access the app
- [ ] Room ID sharing works
- [ ] P2P connection establishes
- [ ] Video/audio working
- [ ] Network stats showing

---

## 🐛 Troubleshooting

### "Cannot connect to signaling server"
- Check backend is running: `node server-example.js`
- Check URL in `.env` matches backend URL
- Check firewall isn't blocking port 5000

### "No video/audio"
- Check browser permissions (camera/mic)
- Check browser console for errors
- Try different browser
- Check if camera/mic works in other apps

### "Connection fails" (Remote Testing)
- Ensure backend is publicly accessible
- Check STUN server is reachable
- Try same network first
- Check firewall/port forwarding

### "WebRTC connection failed"
- Both users need HTTPS (or localhost)
- Check STUN server: `stun:stun.l.google.com:19302`
- May need TURN server for strict NATs

---

## 📝 For Academic Demonstration

**Best Approach:**
1. **For in-class demo:** Use Method 1 (two browser windows) - works perfectly
2. **For submission:** Include screenshots of:
   - Two video streams
   - Network stats panel
   - Networking concepts modal
   - Browser console showing signaling messages

**Documentation to Include:**
- Screenshots of the app working
- Network stats showing RTT, bitrate, packet loss
- Explanation of signaling flow
- ICE candidate types observed

---

## 🎓 Quick Demo Script

1. Open two browser windows side-by-side
2. Show the home page
3. Create a room in Window 1
4. Join the same room in Window 2
5. Show both video streams
6. Open Network Stats panel
7. Show Networking Concepts modal
8. Explain: "This demonstrates P2P communication - media flows directly between browsers, not through a server"

