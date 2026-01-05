import { useEffect, useRef } from 'react';

/**
 * VideoTile Component
 * Displays a single video stream (local or remote)
 */
export const VideoTile = ({ stream, isLocal = false, name = 'User' }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [stream]);

  return (
    <div className="relative bg-dark-card rounded-lg overflow-hidden shadow-lg aspect-video">
      {stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isLocal}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-dark-hover">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-dark-hover mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl text-gray-400">{name[0].toUpperCase()}</span>
            </div>
            <p className="text-gray-400">{name}</p>
          </div>
        </div>
      )}
      
      {/* Name label overlay */}
      <div className="absolute bottom-2 left-2 bg-black/60 px-3 py-1 rounded text-sm text-white">
        {name} {isLocal && '(You)'}
      </div>
    </div>
  );
};

