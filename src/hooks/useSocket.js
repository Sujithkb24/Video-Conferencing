import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

/**
 * Socket.IO Hook for Signaling
 * 
 * Computer Networks Concept:
 * Signaling is the process of exchanging session control information
 * (SDP offers/answers, ICE candidates) between peers. Socket.IO uses
 * WebSockets (TCP) for reliable signaling, but media flows via WebRTC
 * (UDP) directly between peers (P2P).
 * 
 * Why Socket.IO for signaling?
 * - Reliable delivery (TCP ensures packets arrive)
 * - Low latency for control messages
 * - Easy room management
 * 
 * Why NOT Socket.IO for media?
 * - Media requires high bandwidth (would overload server)
 * - UDP is better for real-time media (tolerates some packet loss)
 * - P2P reduces server load and improves latency
 */

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const useSocket = (roomId) => {
  const [isConnected, setIsConnected] = useState(false);
  const [socketError, setSocketError] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!roomId) return;

    console.log('[Signaling] Connecting to signaling server...', SOCKET_URL);
    
    // Initialize Socket.IO connection
    socketRef.current = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });

    const socket = socketRef.current;

    // Connection event handlers
    socket.on('connect', () => {
      console.log('[Signaling] Connected to signaling server');
      setIsConnected(true);
      setSocketError(null);
      
      // Join the room
      socket.emit('join-room', roomId);
      console.log('[Signaling] Joined room:', roomId);
    });

    socket.on('disconnect', () => {
      console.log('[Signaling] Disconnected from signaling server');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('[Signaling] Connection error:', error);
      setSocketError(error.message);
      setIsConnected(false);
    });

    // Cleanup on unmount
    return () => {
      console.log('[Signaling] Cleaning up socket connection');
      if (socket) {
        socket.disconnect();
      }
    };
  }, [roomId]);

  return {
    socket: socketRef.current,
    isConnected,
    socketError
  };
};

