import React, { useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const NetworkStats = ({ networkStats, connectionState, isOpen, onClose }) => {
  const rttHistoryRef = useRef([]);
  const bitrateHistoryRef = useRef([]);
  const maxHistoryLength = 30; // Keep last 30 data points

  // Update RTT & Bitrate history
useEffect(() => {
  if (!networkStats) return;

  const rttRaw = networkStats.rtt;
  const rttNum =
    typeof rttRaw === 'number'
      ? rttRaw
      : rttRaw != null && rttRaw !== '' && !Number.isNaN(Number(rttRaw))
      ? Number(rttRaw)
      : null;

  const bitrateRaw = networkStats.bitrate;
  const bitrateNum =
    typeof bitrateRaw === 'number'
      ? bitrateRaw
      : bitrateRaw != null && bitrateRaw !== '' && !Number.isNaN(Number(bitrateRaw))
      ? Number(bitrateRaw)
      : null;

  if (rttNum != null) {
    const rttArr = rttHistoryRef.current;
    if (rttArr.length === 0 || rttArr[rttArr.length - 1] !== rttNum) {
      rttArr.push(rttNum);
      if (rttArr.length > maxHistoryLength) rttArr.shift();
    }
  }

  if (bitrateNum != null) {
    const brArr = bitrateHistoryRef.current;
    if (brArr.length === 0 || brArr[brArr.length - 1] !== bitrateNum) {
      brArr.push(bitrateNum);
      if (brArr.length > maxHistoryLength) brArr.shift();
    }
  }
}, [networkStats, maxHistoryLength]);

  // Clear histories when modal is closed
  useEffect(() => {
    if (!isOpen) {
      rttHistoryRef.current = [];
      bitrateHistoryRef.current = [];
    }
  }, [isOpen]);

  // Memoized chart data (always called, order is stable)
  const rttData = useMemo(
    () => ({
      labels: rttHistoryRef.current.map(() => ''),
      datasets: [
        {
          label: 'RTT (ms)',
          data: [...rttHistoryRef.current],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          normalized: true
        }
      ]
    }),
    [rttHistoryRef.current.length]
  );

  const bitrateData = useMemo(
    () => ({
      labels: bitrateHistoryRef.current.map(() => ''),
      datasets: [
        {
          label: 'Bitrate (kbps)',
          data: [...bitrateHistoryRef.current],
          borderColor: 'rgb(34, 197, 94)',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          normalized: true
        }
      ]
    }),
    [bitrateHistoryRef.current.length]
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: false, // no animation to avoid popping on frequent updates
      plugins: {
        legend: {
          display: true,
          labels: {
            color: '#e5e7eb'
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          display: false,
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: '#9ca3af'
          }
        }
      }
    }),
    []
  );

  // Only branch in JSX, AFTER hooks
  if (!isOpen) {
    return null;
  }

  return (
   <AnimatePresence>
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-gradient-to-br from-black/95 via-black/90 to-slate-900/95 z-50 flex items-center justify-center p-6"
  >
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 20 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="bg-gradient-to-br from-neutral-900/95 via-neutral-900/80 to-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] rounded-3xl w-full max-w-6xl max-h-[95vh] overflow-hidden"
    >
      {/* Enhanced Header */}
      <div className="sticky top-0 bg-gradient-to-r from-neutral-950/95 to-neutral-900/90 backdrop-blur-xl border-b border-white/5 px-8 py-6 flex items-center justify-between">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-black tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-lg"
        >
          Network Diagnostics
        </motion.h2>
        <motion.button
          whileHover={{ scale: 1.05, rotate: 90 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="p-2 rounded-xl bg-neutral-900/50 border border-white/10 hover:border-white/20 hover:bg-neutral-800/50 backdrop-blur-md transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-8 pb-12 space-y-8">
        {/* Key Metrics Grid - Professional Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <motion.div
            whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(59,130,246,0.3)' }}
            className="group bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-2">Latency</p>
            <p className="text-4xl lg:text-3xl font-black text-white mb-1">
              {networkStats?.rtt || 0}<span className="text-lg">ms</span>
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 group-hover:bg-green-300" />
              Round trip to peer
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(239,68,68,0.3)' }}
            className="group bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-2">Packet Loss</p>
            <p className="text-4xl lg:text-3xl font-black text-white mb-1">
              {networkStats?.packetLossPercent || 0}<span className="text-lg">%</span>
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 group-hover:bg-yellow-300" />
              Lost in transit
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(34,197,94,0.3)' }}
            className="group bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-2">Bitrate</p>
            <p className="text-4xl lg:text-3xl font-black text-white mb-1">
              {networkStats?.bitrate !== undefined ? networkStats.bitrate : 0}
              <span className="text-lg">kbps</span>
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 group-hover:bg-emerald-300" />
              Transfer rate
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(99,102,241,0.3)' }}
            className="group bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-2">State</p>
            <p className="text-4xl lg:text-3xl font-black capitalize text-white">
              {connectionState || 'Unknown'}
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 group-hover:bg-blue-300" />
              WebRTC status
            </div>
          </motion.div>
        </motion.div>

        {/* ICE Candidate - Enhanced */}
        {networkStats?.iceCandidateType && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-neutral-900/80 to-blue-900/30 backdrop-blur-xl border border-blue-400/30 rounded-2xl p-6"
          >
            <div className="flex items-center mb-3">
              <p className="text-sm font-mono uppercase tracking-widest text-blue-300 mr-3">NAT Traversal</p>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            </div>
            <p className="text-xl font-black text-white capitalize mb-2">
              {networkStats.iceCandidateType}
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              {networkStats.iceCandidateType === 'host' && '🔗 Direct local network connection'}
              {networkStats.iceCandidateType === 'srflx' && '🌐 Server reflexive (STUN) - NAT traversal'}
              {networkStats.iceCandidateType === 'relay' && '🔄 TURN relay - Strict firewall traversal'}
            </p>
          </motion.div>
        )}

        {/* Charts Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 overflow-hidden"
          >
            <h3 className="text-white font-black tracking-tight mb-6 text-lg">RTT Timeline</h3>
            <div className="h-72 rounded-xl overflow-hidden">
              <Line data={rttData} options={chartOptions} />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 overflow-hidden"
          >
            <h3 className="text-white font-black tracking-tight mb-6 text-lg">Bitrate Timeline</h3>
            <div className="h-72 rounded-xl overflow-hidden">
              <Line data={bitrateData} options={chartOptions} />
            </div>
          </motion.div>
        </motion.div>

        {/* Detailed Stats Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-white font-black tracking-tight mb-6 text-lg">Packet Counters</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Sent</p>
              <p className="text-2xl font-black text-white">{networkStats?.packetsSent || 0}</p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Received</p>
              <p className="text-2xl font-black text-white">{networkStats?.packetsReceived || 0}</p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Bytes Out</p>
              <p className="text-xl font-black text-white">
                {networkStats?.bytesSent ? (networkStats.bytesSent / 1024).toFixed(1) : 0} KB
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Bytes In</p>
              <p className="text-xl font-black text-white">
                {networkStats?.bytesReceived ? (networkStats.bytesReceived / 1024).toFixed(1) : 0} KB
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  </motion.div>
</AnimatePresence>
  );
};
