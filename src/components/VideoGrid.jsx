import { VideoTile } from './VideoTile';

/**
 * VideoGrid Component
 * Displays all video streams in a responsive grid layout
 */
export const VideoGrid = ({ localStream, remoteStream }) => {
  const hasStreams = localStream || remoteStream;
  const streamCount = (localStream ? 1 : 0) + (remoteStream ? 1 : 0);

  // Determine grid layout based on number of streams
  const gridClass = streamCount === 1 
    ? 'grid-cols-1' 
    : streamCount === 2 
    ? 'grid-cols-1 md:grid-cols-2' 
    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid ${gridClass} gap-4 p-4 h-full`}>
      {localStream && (
        <VideoTile 
          stream={localStream} 
          isLocal={true} 
          name="You"
        />
      )}
      {remoteStream && (
        <VideoTile 
          stream={remoteStream} 
          isLocal={false} 
          name="Peer"
        />
      )}
      {!hasStreams && (
        <div className="col-span-full flex items-center justify-center h-full">
          <div className="text-center text-gray-400">
            <p className="text-xl mb-2">Waiting for participants...</p>
            <p className="text-sm">Share this room ID to invite others</p>
          </div>
        </div>
      )}
    </div>
  );
};

