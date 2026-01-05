/**
 * Network Metrics Utilities
 * 
 * Extracts and processes WebRTC statistics for network analysis
 * 
 * Computer Networks Concepts:
 * - RTT (Round Trip Time): Time for a packet to travel to peer and back
 * - Bitrate: Data transfer rate (bandwidth utilization)
 * - Packet Loss: Percentage of packets lost in transit
 * - Jitter: Variation in packet arrival times
 */

/**
 * Parse WebRTC stats and extract network metrics
 * @param {RTCStatsReport} stats - WebRTC statistics report
 * @returns {Object} Network metrics object
 */
export const parseNetworkStats = (stats) => {
  let metrics = {
    rtt: 0,
    bitrate: 0,
    packetsLost: 0,
    packetsReceived: 0,
    packetsSent: 0,
    bytesReceived: 0,
    bytesSent: 0,
    jitter: 0,
    connectionState: 'unknown',
    iceConnectionState: 'unknown',
    iceCandidateType: 'unknown'
  };

  // Iterate through all stats entries
  stats.forEach((report) => {
    // Extract RTT from candidate-pair or transport stats
    if (report.type === 'candidate-pair' && report.state === 'succeeded') {
      if (report.currentRoundTripTime) {
        metrics.rtt = Math.round(report.currentRoundTripTime * 1000); // Convert to ms
      }
    }

    // Extract inbound (received) stats
    if (report.type === 'inbound-rtp' && report.mediaType === 'video') {
      if (report.packetsLost !== undefined) {
        metrics.packetsLost += report.packetsLost;
      }
      if (report.packetsReceived !== undefined) {
        metrics.packetsReceived += report.packetsReceived;
      }
      if (report.bytesReceived !== undefined) {
        metrics.bytesReceived += report.bytesReceived;
      }
      if (report.jitter !== undefined) {
        metrics.jitter = report.jitter;
      }
    }

    // Extract outbound (sent) stats
    if (report.type === 'outbound-rtp' && report.mediaType === 'video') {
      if (report.packetsSent !== undefined) {
        metrics.packetsSent += report.packetsSent;
      }
      if (report.bytesSent !== undefined) {
        metrics.bytesSent += report.bytesSent;
      }
    }

    // Extract connection states
    if (report.type === 'transport') {
      if (report.dtlsState) {
        metrics.connectionState = report.dtlsState;
      }
    }

    // Extract ICE candidate type
    if (report.type === 'local-candidate' || report.type === 'remote-candidate') {
      if (report.candidateType) {
        metrics.iceCandidateType = report.candidateType; // host, srflx, relay
      }
    }
  });

  // Calculate packet loss percentage
  const totalPackets = metrics.packetsReceived + metrics.packetsLost;
  if (totalPackets > 0) {
    metrics.packetLossPercent = ((metrics.packetsLost / totalPackets) * 100).toFixed(2);
  } else {
    metrics.packetLossPercent = 0;
  }

  return metrics;
};

/**
 * Calculate connection quality based on metrics
 * @param {Object} metrics - Network metrics object
 * @returns {string} Quality label: 'Good', 'Medium', 'Poor'
 */
export const getConnectionQuality = (metrics) => {
  const { rtt, packetLossPercent } = metrics;

  // Good: RTT < 150ms, packet loss < 1%
  if (rtt < 150 && parseFloat(packetLossPercent) < 1) {
    return 'Good';
  }
  
  // Medium: RTT < 300ms, packet loss < 5%
  if (rtt < 300 && parseFloat(packetLossPercent) < 5) {
    return 'Medium';
  }
  
  // Poor: Everything else
  return 'Poor';
};

/**
 * Format bytes to human-readable format
 */
export const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

