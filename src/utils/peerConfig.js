/**
 * WebRTC Peer Connection Configuration
 * 
 * This configuration defines how peers establish connections:
 * - STUN servers help discover public IP addresses (NAT traversal)
 * - No TURN servers = pure P2P (media flows directly between peers)
 * 
 * Computer Networks Concept:
 * STUN (Session Traversal Utilities for NAT) servers allow peers behind
 * NAT/firewalls to discover their public IP and port, enabling direct
 * peer-to-peer connections without a media relay server.
 */

export const peerConfiguration = {
  iceServers: [
    {
      urls: 'stun:stun.l.google.com:19302'
    }
    // Note: TURN servers would be added here for NAT traversal fallback
    // but we're using pure P2P for this academic project
  ],
  iceCandidatePoolSize: 10
};

/**
 * Media Constraints
 * Defines the quality and type of media streams
 * 
 * Note: Using 'ideal' instead of 'exact' allows browsers to fall back
 * to available devices if the exact specifications aren't available.
 */
export const mediaConstraints = {
  video: {
    width: { ideal: 1280, min: 640 },
    height: { ideal: 720, min: 480 },
    frameRate: { ideal: 30, min: 15 }
  },
  audio: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true
  }
};

/**
 * Fallback constraints (audio only)
 * Used when video device is unavailable or in use
 */
export const audioOnlyConstraints = {
  audio: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true
  },
  video: false
};

