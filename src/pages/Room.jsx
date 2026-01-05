import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import { useWebRTC } from '../hooks/useWebRTC';
import { VideoGrid } from '../components/VideoGrid';
import { ControlBar } from '../components/ControlBar';
import { RoomHeader } from '../components/RoomHeader';
import { NetworkStats } from '../components/NetworkStats';
import { NetworkingConcepts } from '../components/NetworkingConcepts';
import { mediaConstraints } from '../utils/peerConfig';

/**
 * Room Page
 * Main video conferencing room where P2P connection is established
 */
export const Room = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  
  const [localStream, setLocalStream] = useState(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showNetworkStats, setShowNetworkStats] = useState(false);
  const [showNetworkingConcepts, setShowNetworkingConcepts] = useState(false);
  const [hasVideo, setHasVideo] = useState(true); // Track if video is available
  
  const localStreamRef = useRef(null);
  const screenStreamRef = useRef(null);

  // Initialize Socket.IO connection for signaling
  const { socket, isConnected: isSocketConnected } = useSocket(roomId);

  // Initialize WebRTC peer connection
  const {
    remoteStream,
    isConnected: isWebRTCConnected,
    connectionState,
    networkStats,
    connectionQuality,
    cleanup: cleanupWebRTC
  } = useWebRTC(socket, roomId, localStreamRef);

  /**
   * Get user media (camera and microphone)
   * This is the first step in establishing a video call
   */
  const getLocalStream = async (retryCount = 0) => {
    try {
      // First, try to stop any existing tracks to free up the device
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => {
          track.stop();
          console.log('[Media] Stopped existing track:', track.kind);
        });
        localStreamRef.current = null;
      }

      console.log('[Media] Requesting user media... (attempt ' + (retryCount + 1) + ')');
      
      // Try to get media with full constraints first
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia(mediaConstraints);
      } catch (videoError) {
        // If video fails (device in use), try audio only
        if (videoError.name === 'NotReadableError' || videoError.name === 'NotAllowedError') {
          console.warn('[Media] Video failed, trying audio only...', videoError);
          try {
            stream = await navigator.mediaDevices.getUserMedia({
              audio: mediaConstraints.audio,
              video: false
            });
            console.log('[Media] Got audio-only stream (video unavailable)');
          } catch (audioError) {
            throw videoError; // Throw original error
          }
        } else {
          throw videoError;
        }
      }

      localStreamRef.current = stream;
      setLocalStream(stream);
      
      // Check if video track exists
      const hasVideoTrack = stream.getVideoTracks().length > 0;
      setHasVideo(hasVideoTrack);
      
      if (!hasVideoTrack) {
        console.warn('[Media] Video unavailable, using audio only');
      }
      
      console.log('[Media] Got local stream successfully');
    } catch (error) {
      console.error('[Media] Error accessing media devices:', error);
      
      // Provide specific error messages
      let errorMessage = 'Failed to access camera/microphone.';
      
      if (error.name === 'NotReadableError') {
        errorMessage = 'Camera/microphone is in use by another application. Please close other apps using the camera and try again.';
      } else if (error.name === 'NotAllowedError') {
        errorMessage = 'Camera/microphone permission denied. Please allow access in your browser settings.';
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No camera/microphone found. Please connect a device.';
      } else if (error.name === 'OverconstrainedError') {
        errorMessage = 'Camera does not support the requested settings.';
      }

      // Retry once after a short delay if it's a NotReadableError
      if (error.name === 'NotReadableError' && retryCount < 1) {
        console.log('[Media] Retrying in 2 seconds...');
        setTimeout(() => {
          getLocalStream(retryCount + 1);
        }, 2000);
        return;
      }

      alert(errorMessage + '\n\nError: ' + error.message);
    }
  };

  /**
   * Stop all media tracks
   */
  const stopLocalStream = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
      setLocalStream(null);
    }
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach(track => track.stop());
      screenStreamRef.current = null;
    }
  };

  /**
   * Toggle microphone
   */
  const handleToggleMic = () => {
    if (localStreamRef.current) {
      const audioTracks = localStreamRef.current.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMicOn(!isMicOn);
    }
  };

  /**
   * Toggle camera
   */
  const handleToggleCamera = () => {
    if (localStreamRef.current) {
      const videoTracks = localStreamRef.current.getVideoTracks();
      videoTracks.forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsCameraOn(!isCameraOn);
    }
  };

  /**
   * Toggle screen sharing
   */
  const handleToggleScreenShare = async () => {
    try {
      if (!isScreenSharing) {
        // Start screen sharing
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true
        });
        
        screenStreamRef.current = screenStream;
        
        // Replace video track in peer connection
        if (localStreamRef.current && socket) {
          const videoTrack = screenStream.getVideoTracks()[0];
          const sender = localStreamRef.current.getVideoTracks()[0];
          // Note: In a full implementation, you'd replace the track in the peer connection
          // For simplicity, we're just updating the local stream
          setLocalStream(screenStream);
        }
        
        setIsScreenSharing(true);

        // Stop screen sharing when user clicks stop in browser UI
        screenStream.getVideoTracks()[0].onended = () => {
          handleToggleScreenShare();
        };
      } else {
        // Stop screen sharing, return to camera
        if (screenStreamRef.current) {
          screenStreamRef.current.getTracks().forEach(track => track.stop());
          screenStreamRef.current = null;
        }
        setLocalStream(localStreamRef.current);
        setIsScreenSharing(false);
      }
    } catch (error) {
      console.error('[Media] Error with screen sharing:', error);
    }
  };

  /**
   * Leave call and cleanup
   */
  const handleLeaveCall = () => {
    stopLocalStream();
    cleanupWebRTC();
    if (socket) {
      socket.disconnect();
    }
    navigate('/');
  };

  // Get local stream on mount
  useEffect(() => {
    getLocalStream();

    return () => {
      stopLocalStream();
      cleanupWebRTC();
    };
  }, []);

  return (
    <div className="h-screen bg-dark-bg overflow-hidden relative">
      {/* Warning if video unavailable */}
      {!hasVideo && localStream && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-50 bg-yellow-600/90 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
          ⚠️ Video unavailable (camera in use). Audio-only mode active.
        </div>
      )}

      {/* Room Header */}
      <RoomHeader
        roomId={roomId}
        connectionQuality={connectionQuality}
        isSocketConnected={isSocketConnected}
        onShowNetworkingConcepts={() => setShowNetworkingConcepts(true)}
      />

      {/* Video Grid */}
      <div className="h-full pt-24 pb-32">
        <VideoGrid localStream={localStream} remoteStream={remoteStream} />
      </div>

      {/* Control Bar */}
      <ControlBar
        isMicOn={isMicOn}
        isCameraOn={isCameraOn}
        isScreenSharing={isScreenSharing}
        onToggleMic={handleToggleMic}
        onToggleCamera={handleToggleCamera}
        onToggleScreenShare={handleToggleScreenShare}
        onLeaveCall={handleLeaveCall}
      />

      {/* Network Stats Button */}
      <button
        onClick={() => setShowNetworkStats(true)}
        className="fixed bottom-24 right-6 bg-dark-card hover:bg-dark-hover text-white px-4 py-2 rounded-lg shadow-lg transition-colors z-40"
      >
        📊 Network Stats
      </button>

      {/* Network Stats Modal */}
      <NetworkStats
        networkStats={networkStats}
        connectionState={connectionState}
        isOpen={showNetworkStats}
        onClose={() => setShowNetworkStats(false)}
      />

      {/* Networking Concepts Modal */}
      <NetworkingConcepts
        isOpen={showNetworkingConcepts}
        onClose={() => setShowNetworkingConcepts(false)}
      />
    </div>
  );
};

