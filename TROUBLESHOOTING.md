# Troubleshooting Guide

## "Device in use" Error (NotReadableError)

This error occurs when the camera/microphone is already being used by another application or browser window.

### Solutions:

#### Solution 1: Close First Browser Window
1. Close the first browser window completely
2. Wait 2-3 seconds for the device to be released
3. Open a new browser window and join the room
4. Then open the second browser window

#### Solution 2: Use Different Browsers
- **Window 1**: Use Chrome → `http://localhost:3000`
- **Window 2**: Use Firefox → `http://localhost:3000`
- Different browsers can sometimes access the same device simultaneously

#### Solution 3: Check Other Applications
Close any applications that might be using the camera:
- Zoom, Teams, Skype
- Camera app
- Other browser tabs with video calls
- Screen recording software
- Security software with camera access

#### Solution 4: Use Audio-Only Mode
The app will automatically fall back to audio-only if video fails. You can still test:
- Audio communication
- WebRTC connection
- Network statistics
- Signaling flow

#### Solution 5: Restart Browser
Sometimes browsers hold onto device locks:
1. Close ALL browser windows
2. Wait 5 seconds
3. Restart browser
4. Try again

#### Solution 6: Windows Camera Privacy Settings
1. Go to Windows Settings → Privacy → Camera
2. Make sure "Allow apps to access your camera" is ON
3. Make sure your browser is allowed

---

## Common Issues

### "Permission Denied" (NotAllowedError)
- **Solution**: Click the camera/mic icon in the browser address bar
- Allow permissions when prompted
- Check browser settings → Privacy → Camera/Microphone

### "No Device Found" (NotFoundError)
- **Solution**: 
  - Check if camera/mic is connected
  - Check Device Manager (Windows)
  - Try a different USB port
  - Restart computer

### Connection Fails
- **Check**: Backend server is running (`node server-example.js`)
- **Check**: Both windows are connected to signaling server
- **Check**: Browser console for errors
- **Try**: Refresh both browser windows

### No Video/Audio in Remote Stream
- **Check**: Both users granted permissions
- **Check**: Network stats panel (should show connection)
- **Check**: Browser console for WebRTC errors
- **Try**: Leave and rejoin the room

### Network Stats Not Showing
- **Wait**: Stats appear after connection is established
- **Check**: Browser console for errors
- **Check**: Connection state in room header

---

## Testing Tips

### For Best Results:
1. **Test one at a time**: Close first window before opening second
2. **Use different browsers**: Chrome + Firefox works best
3. **Check permissions**: Grant camera/mic access when prompted
4. **Check console**: Browser DevTools → Console for detailed logs
5. **Start fresh**: Close all browser windows between tests

### What to Check:
- ✅ Backend server running (port 5000)
- ✅ Frontend running (port 3000)
- ✅ Both browsers connected (green dot in header)
- ✅ Camera/mic permissions granted
- ✅ Room ID matches in both windows
- ✅ Network stats showing data

---

## Browser-Specific Notes

### Chrome/Edge
- Usually works well
- May lock device to first window
- Try incognito mode for second window

### Firefox
- Good for testing (different from Chrome)
- May have different permission prompts
- Usually allows multiple instances

### Safari
- May have stricter permissions
- Requires HTTPS in production
- Good for testing on Mac

---

## Still Having Issues?

1. **Check browser console** (F12 → Console tab)
   - Look for error messages
   - Check signaling messages
   - Verify WebRTC connection

2. **Check backend server console**
   - Should show client connections
   - Should show room joins
   - Should show offer/answer/ICE candidate forwarding

3. **Try audio-only mode**
   - The app will work with audio only
   - Still demonstrates P2P communication
   - Network stats will still work

4. **Test with one window first**
   - Make sure one window works
   - Then try adding second window
   - This helps isolate the issue

