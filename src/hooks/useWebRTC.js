import { useEffect, useRef, useState, useCallback } from 'react';
import { peerConfiguration, mediaConstraints } from '../utils/peerConfig';
import { parseNetworkStats, getConnectionQuality } from '../utils/networkMetrics';

/**
 * WebRTC Hook - Core P2P Connection Logic
 * 
 * Computer Networks Concepts Demonstrated:
 * 1. Peer-to-Peer Communication: Media flows directly between peers (no server relay)
 * 2. Signaling: SDP offer/answer exchange via Socket.IO
 * 3. ICE Candidates: Network path discovery (host, srflx, relay)
 * 4. NAT Traversal: STUN server helps discover public IP
 * 5. Media Packet Flow: Real-time video/audio over UDP
 */

export const useWebRTC = (socket, roomId, localStreamRef) => {
  const [remoteStream, setRemoteStream] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState('new');
  const [networkStats, setNetworkStats] = useState(null);
  const [connectionQuality, setConnectionQuality] = useState('Unknown');
  
  const peerConnectionRef = useRef(null);
  const statsIntervalRef = useRef(null);
  // Keep previous metrics to compute deltas (for bitrate)
  const prevMetricsRef = useRef(null);
  const prevMetricsTimestampRef = useRef(null);

  /**
   * Create RTCPeerConnection instance
   * This is the core WebRTC object that manages P2P connection
   */
  const createPeerConnection = useCallback(() => {
    console.log('[WebRTC] Creating peer connection with STUN server...');
    
    // Create peer connection with STUN configuration
    // STUN helps with NAT traversal by discovering public IP
    const pc = new RTCPeerConnection(peerConfiguration);

    // Add local stream tracks to peer connection
    // These tracks will be sent to the remote peer
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        pc.addTrack(track, localStreamRef.current);
        console.log('[WebRTC] Added local track:', track.kind);
      });
    }

    // Handle incoming remote stream
    // When remote peer adds tracks, this event fires
    pc.ontrack = (event) => {
      console.log('[WebRTC] Received remote track:', event.track.kind);
      setRemoteStream(event.streams[0]);
    };

    // ICE Candidate Event
    // ICE (Interactive Connectivity Establishment) finds the best network path
    // Candidates represent different network paths (local IP, public IP via STUN, relay)
    pc.onicecandidate = (event) => {
      if (event.candidate && socket) {
        console.log('[WebRTC] Sending ICE candidate:', event.candidate.candidate);
        socket.emit('ice-candidate', {
          candidate: event.candidate,
          roomId
        });
      }
    };

    // Connection State Monitoring
    pc.onconnectionstatechange = () => {
      const state = pc.connectionState;
      console.log('[WebRTC] Connection state:', state);
      setConnectionState(state);
      setIsConnected(state === 'connected');
    };

    // ICE Connection State (more detailed than connectionState)
    pc.oniceconnectionstatechange = () => {
      const iceState = pc.iceConnectionState;
      console.log('[WebRTC] ICE connection state:', iceState);
      
      if (iceState === 'failed' || iceState === 'disconnected') {
        console.warn('[WebRTC] ICE connection failed or disconnected');
      }
    };

    peerConnectionRef.current = pc;
    return pc;
  }, [socket, roomId, localStreamRef]);

  /**
   * Start collecting network statistics
   * Polls WebRTC stats API every second to analyze network performance
   */
  const startStatsCollection = useCallback(() => {
    if (statsIntervalRef.current) {
      clearInterval(statsIntervalRef.current);
    }

    statsIntervalRef.current = setInterval(async () => {
      if (peerConnectionRef.current) {
        try {
          const stats = await peerConnectionRef.current.getStats();
          const metrics = parseNetworkStats(stats);

          // Compute bitrate (kbps) using delta of bytesReceived over elapsed time
          const now = Date.now();
          const prev = prevMetricsRef.current;
          const prevTs = prevMetricsTimestampRef.current || now;
          let bitrateKbps = 0;

          if (prev && prev.bytesReceived !== undefined && metrics.bytesReceived !== undefined) {
            const elapsedSec = (now - prevTs) / 1000;
            if (elapsedSec > 0) {
              const bytesDelta = metrics.bytesReceived - prev.bytesReceived;
              const bytesPerSec = bytesDelta / elapsedSec;
              bitrateKbps = Math.max(0, (bytesPerSec * 8) / 1024); // kbps
            }
          }

          // Attach computed bitrate to metrics (rounded)
          metrics.bitrate = parseFloat(bitrateKbps.toFixed(2));

          // Store current metrics info for next delta calculation
          prevMetricsRef.current = {
            bytesReceived: metrics.bytesReceived,
            bytesSent: metrics.bytesSent
          };
          prevMetricsTimestampRef.current = now;

          const quality = getConnectionQuality(metrics);
          
          setNetworkStats(metrics);
          setConnectionQuality(quality);
        } catch (error) {
          console.error('[WebRTC] Error getting stats:', error);
        }
      }
    }, 1000); // Poll every 1 second
  }, []);

  /**
   * Create and send SDP Offer
   * Offer contains session description (codecs, media types, etc.)
   */
  const createOffer = useCallback(async () => {
    if (!peerConnectionRef.current || !socket) return;

    try {
      console.log('[WebRTC] Creating offer...');
      const offer = await peerConnectionRef.current.createOffer();
      await peerConnectionRef.current.setLocalDescription(offer);
      
      console.log('[WebRTC] Sending offer to signaling server');
      socket.emit('offer', {
        offer,
        roomId
      });
    } catch (error) {
      console.error('[WebRTC] Error creating offer:', error);
    }
  }, [socket, roomId]);

  /**
   * Handle incoming SDP Offer
   * Create and send answer back
   */
  const handleOffer = useCallback(async (offer) => {
    if (!peerConnectionRef.current) {
      createPeerConnection();
      // Start collecting stats for the newly created connection
      startStatsCollection();
    }

    try {
      console.log('[WebRTC] Received offer, creating answer...');
      await peerConnectionRef.current.setRemoteDescription(offer);
      const answer = await peerConnectionRef.current.createAnswer();
      await peerConnectionRef.current.setLocalDescription(answer);
      
      console.log('[WebRTC] Sending answer to signaling server');
      socket.emit('answer', {
        answer,
        roomId
      });
    } catch (error) {
      console.error('[WebRTC] Error handling offer:', error);
    }
  }, [socket, roomId, createPeerConnection, startStatsCollection]);

  /**
   * Handle incoming SDP Answer
   */
  const handleAnswer = useCallback(async (answer) => {
    if (!peerConnectionRef.current) return;

    try {
      console.log('[WebRTC] Received answer');
      await peerConnectionRef.current.setRemoteDescription(answer);
    } catch (error) {
      console.error('[WebRTC] Error handling answer:', error);
    }
  }, []);

  /**
   * Handle incoming ICE Candidate
   * Add candidate to peer connection to establish network path
   */
  const handleIceCandidate = useCallback(async (candidate) => {
    if (!peerConnectionRef.current) return;

    try {
      console.log('[WebRTC] Adding ICE candidate');
      await peerConnectionRef.current.addIceCandidate(candidate);
    } catch (error) {
      console.error('[WebRTC] Error adding ICE candidate:', error);
    }
  }, []);

  /**
   * Cleanup peer connection
   */
  const cleanup = useCallback(() => {
    if (statsIntervalRef.current) {
      clearInterval(statsIntervalRef.current);
      statsIntervalRef.current = null;
    }

    // Clear stored previous metrics
    prevMetricsRef.current = null;
    prevMetricsTimestampRef.current = null;

    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    setRemoteStream(null);
    setIsConnected(false);
    setConnectionState('closed');
    setNetworkStats(null);
  }, []);

  // Set up Socket.IO event listeners for signaling
  useEffect(() => {
    if (!socket) return;

    // Listen for user joined event - existing peer creates offer
    socket.on('user-joined', (userId) => {
      console.log('[Signaling] User joined:', userId);
      if (!peerConnectionRef.current) {
        createPeerConnection();
        startStatsCollection();
        // Existing peer creates offer when new peer joins
        setTimeout(() => createOffer(), 1000);
      }
    });

    // Listen for offer from remote peer
    socket.on('offer', (data) => {
      console.log('[Signaling] Received offer');
      handleOffer(data.offer);
    });

    // Listen for answer from remote peer
    socket.on('answer', (data) => {
      console.log('[Signaling] Received answer');
      handleAnswer(data.answer);
    });

    // Listen for ICE candidates from remote peer
    socket.on('ice-candidate', (data) => {
      console.log('[Signaling] Received ICE candidate');
      handleIceCandidate(data.candidate);
    });

    // Listen for user left event
    socket.on('user-left', () => {
      console.log('[Signaling] User left');
      cleanup();
    });

    return () => {
      socket.off('user-joined');
      socket.off('offer');
      socket.off('answer');
      socket.off('ice-candidate');
      socket.off('user-left');
    };
  }, [socket, handleOffer, handleAnswer, handleIceCandidate, createOffer, createPeerConnection, startStatsCollection, cleanup]);

  // Initialize peer connection when local stream is ready
  useEffect(() => {
    if (localStreamRef.current && socket && !peerConnectionRef.current) {
      createPeerConnection();
      startStatsCollection();
    }
  }, [localStreamRef.current, socket, createPeerConnection, startStatsCollection]);

  return {
    remoteStream,
    isConnected,
    connectionState,
    networkStats,
    connectionQuality,
    cleanup
  };
};

