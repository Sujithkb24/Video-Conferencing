/**
 * RoomHeader Component
 * Displays room information and connection status
 */
export const RoomHeader = ({ roomId, connectionQuality, isSocketConnected, onShowNetworkingConcepts }) => {
  const getQualityColor = (quality) => {
    switch (quality) {
      case 'Good':
        return 'bg-green-500';
      case 'Medium':
        return 'bg-yellow-500';
      case 'Poor':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="absolute top-4 left-4 right-4 z-40 flex justify-between items-center">
      {/* Left: Room ID */}
      <div className="bg-dark-card rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm">Room ID:</span>
          <span className="text-white font-mono font-semibold">{roomId}</span>
          <button
            onClick={() => navigator.clipboard.writeText(roomId)}
            className="text-gray-400 hover:text-white transition-colors"
            title="Copy room ID"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right: Status indicators and info */}
      <div className="flex items-center gap-3">
        {/* Networking Concepts Button */}
        <button
          onClick={onShowNetworkingConcepts}
          className="bg-dark-card rounded-lg px-4 py-2 shadow-lg text-white hover:bg-dark-hover transition-colors text-sm"
        >
          📚 Networking Concepts
        </button>

        {/* Connection Quality */}
        <div className="bg-dark-card rounded-lg px-4 py-2 shadow-lg flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getQualityColor(connectionQuality)}`} />
          <span className="text-white text-sm">{connectionQuality}</span>
        </div>

        {/* Socket Connection Status */}
        <div className="bg-dark-card rounded-lg px-4 py-2 shadow-lg flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isSocketConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-white text-sm">
            {isSocketConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>
    </div>
  );
};

