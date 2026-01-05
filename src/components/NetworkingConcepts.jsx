/**
 * NetworkingConcepts Component
 * 
 * Educational modal explaining Computer Networks concepts
 * relevant to WebRTC and P2P video conferencing
 */
export const NetworkingConcepts = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-dark-card rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">📚 Networking Concepts</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-gray-300">
          {/* WebRTC Architecture */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">🌐 WebRTC Architecture</h3>
            <p className="mb-3">
              WebRTC (Web Real-Time Communication) enables peer-to-peer communication directly
              between browsers without requiring a media server. This architecture reduces latency
              and server load compared to server-based solutions.
            </p>
            <div className="bg-dark-hover rounded-lg p-4 mb-3">
              <p className="text-sm">
                <strong className="text-white">Key Components:</strong>
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                <li><strong>RTCPeerConnection:</strong> Manages the P2P connection</li>
                <li><strong>MediaStream:</strong> Handles audio/video capture and playback</li>
                <li><strong>RTCDataChannel:</strong> Enables arbitrary data exchange (not used here)</li>
              </ul>
            </div>
          </section>

          {/* Signaling vs Media Path */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">📡 Signaling vs Media Path</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-dark-hover rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">Signaling (Socket.IO)</h4>
                <p className="text-sm mb-2">
                  <strong>Protocol:</strong> WebSocket (TCP)
                </p>
                <p className="text-sm mb-2">
                  <strong>Purpose:</strong> Exchange session control information
                </p>
                <ul className="list-disc list-inside text-sm space-y-1">
                  <li>SDP offers and answers</li>
                  <li>ICE candidate exchange</li>
                  <li>Room management</li>
                </ul>
                <p className="text-sm mt-2 text-gray-400">
                  <strong>Why TCP?</strong> Reliable delivery is critical for control messages
                </p>
              </div>
              <div className="bg-dark-hover rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">Media Path (WebRTC)</h4>
                <p className="text-sm mb-2">
                  <strong>Protocol:</strong> RTP over UDP
                </p>
                <p className="text-sm mb-2">
                  <strong>Purpose:</strong> Real-time audio/video transmission
                </p>
                <ul className="list-disc list-inside text-sm space-y-1">
                  <li>Direct peer-to-peer</li>
                  <li>Low latency</li>
                  <li>Tolerates some packet loss</li>
                </ul>
                <p className="text-sm mt-2 text-gray-400">
                  <strong>Why UDP?</strong> Lower latency, acceptable for real-time media
                </p>
              </div>
            </div>
          </section>

          {/* ICE Candidates */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">🔍 ICE Candidates</h3>
            <p className="mb-3">
              ICE (Interactive Connectivity Establishment) finds the best network path between peers.
              Each candidate represents a potential connection path.
            </p>
            <div className="bg-dark-hover rounded-lg p-4 space-y-3">
              <div>
                <p className="text-white font-semibold mb-1">1. Host Candidate</p>
                <p className="text-sm text-gray-400">
                  Direct connection using local IP address. Used when both peers are on the same network.
                </p>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">2. Server Reflexive (srflx) Candidate</p>
                <p className="text-sm text-gray-400">
                  Public IP discovered via STUN server. Used when peers are behind NAT/firewalls.
                </p>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">3. Relayed Candidate</p>
                <p className="text-sm text-gray-400">
                  Connection via TURN server. Used as fallback when direct connection fails.
                </p>
              </div>
            </div>
          </section>

          {/* STUN Servers */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">❄️ STUN Servers</h3>
            <p className="mb-3">
              STUN (Session Traversal Utilities for NAT) servers help peers discover their public
              IP addresses and ports, enabling NAT traversal.
            </p>
            <div className="bg-dark-hover rounded-lg p-4">
              <p className="text-sm mb-2">
                <strong className="text-white">How it works:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Peer sends request to STUN server</li>
                <li>STUN server responds with peer's public IP and port</li>
                <li>Peer uses this information in ICE candidates</li>
                <li>Remote peer can now establish direct connection</li>
              </ol>
              <p className="text-sm mt-3 text-gray-400">
                <strong>In this app:</strong> We use Google's public STUN server
                (<code className="bg-dark-bg px-1 rounded">stun:stun.l.google.com:19302</code>)
              </p>
            </div>
          </section>

          {/* NAT Traversal */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">🚪 NAT Traversal</h3>
            <p className="mb-3">
              NAT (Network Address Translation) allows multiple devices to share a single public IP.
              NAT traversal enables direct P2P connections through NAT/firewalls.
            </p>
            <div className="bg-dark-hover rounded-lg p-4">
              <p className="text-sm mb-2">
                <strong className="text-white">The Problem:</strong>
              </p>
              <p className="text-sm mb-3 text-gray-400">
                Devices behind NAT have private IPs (e.g., 192.168.1.100) that aren't
                reachable from the internet. Direct P2P connection seems impossible.
              </p>
              <p className="text-sm mb-2">
                <strong className="text-white">The Solution:</strong>
              </p>
              <p className="text-sm text-gray-400">
                STUN helps discover public IP. ICE tries multiple connection paths.
                If direct connection fails, TURN server can relay traffic (not used in this project).
              </p>
            </div>
          </section>

          {/* P2P vs Server-Based */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">⚖️ P2P vs Server-Based Calls</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-dark-hover rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">✅ Peer-to-Peer (This App)</h4>
                <ul className="list-disc list-inside text-sm space-y-1">
                  <li>Lower latency (direct connection)</li>
                  <li>Reduced server bandwidth</li>
                  <li>Better scalability</li>
                  <li>May fail behind strict NATs</li>
                </ul>
              </div>
              <div className="bg-dark-hover rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🖥️ Server-Based (e.g., Zoom)</h4>
                <ul className="list-disc list-inside text-sm space-y-1">
                  <li>Higher latency (via server)</li>
                  <li>High server bandwidth required</li>
                  <li>Works behind any NAT</li>
                  <li>Easier to implement</li>
                </ul>
              </div>
            </div>
          </section>

          {/* TCP vs UDP */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">🔌 TCP vs UDP Relevance</h3>
            <div className="bg-dark-hover rounded-lg p-4 space-y-3">
              <div>
                <p className="text-white font-semibold mb-1">TCP (Transmission Control Protocol)</p>
                <p className="text-sm text-gray-400">
                  Used for signaling (Socket.IO). Ensures reliable delivery of control messages.
                  Slower but guaranteed delivery.
                </p>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">UDP (User Datagram Protocol)</p>
                <p className="text-sm text-gray-400">
                  Used for media (WebRTC). Faster, lower latency. Some packet loss is acceptable
                  for real-time media (video can tolerate minor glitches).
                </p>
              </div>
            </div>
          </section>

          {/* Network Metrics Explained */}
          <section>
            <h3 className="text-xl font-bold text-white mb-3">📊 Network Metrics Explained</h3>
            <div className="bg-dark-hover rounded-lg p-4 space-y-3">
              <div>
                <p className="text-white font-semibold mb-1">RTT (Round Trip Time)</p>
                <p className="text-sm text-gray-400">
                  Time for a packet to travel to the peer and back. Lower is better.
                  Good: &lt;150ms, Poor: &gt;300ms
                </p>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Packet Loss</p>
                <p className="text-sm text-gray-400">
                  Percentage of packets lost in transit. Lower is better.
                  Good: &lt;1%, Poor: &gt;5%
                </p>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Bitrate</p>
                <p className="text-sm text-gray-400">
                  Data transfer rate (bandwidth utilization). Higher bitrate = better quality
                  (up to a point). Typical video call: 500-2000 kbps
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

