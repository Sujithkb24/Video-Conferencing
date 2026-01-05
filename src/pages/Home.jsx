import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';

const FloatingCube = () => {
  return (
    <mesh rotation={[0.6, 0.8, 0.3]}>
      <boxGeometry args={[1.9, 1.9, 1.9]} />
      <meshStandardMaterial
        color="#4f9cf9"
        metalness={0.8}
        roughness={0.1}
      />
    </mesh>
  );
};


export const Home = () => {
  const [roomId, setRoomId] = useState('');
  const navigate = useNavigate();

  const handleJoinRoom = (e) => {
    e.preventDefault();
    if (roomId.trim()) {
      navigate(`/room/${roomId.trim()}`);
    }
  };

  const handleCreateRoom = () => {
    // Generate a random room ID
    const newRoomId = Math.random().toString(36).substring(2, 9).toUpperCase();
    navigate(`/room/${newRoomId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-neutral-900 text-white flex items-center justify-center p-4">
     
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.9),_transparent_55%)] mix-blend-screen opacity-60" />

      <div className="relative z-10 grid w-full max-w-5xl gap-10 md:grid-cols-[1.3fr_1fr] items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-gradient-to-br from-neutral-900/80 via-neutral-900/70 to-black/70 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.8)] rounded-2xl p-8 md:p-10 space-y-8"
        >
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
              Real-time communication
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
              P2P <span className="text-blue-500">Video</span> Conferencing
            </h1>
            <p className="text-sm text-gray-400">
              Secure peer-to-peer rooms with WebRTC, powered by a lightweight signaling layer and optimized for low-latency calls.
            </p>
          </div>

          <div className="space-y-4">
            
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 18px 45px rgba(37,99,235,0.45)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCreateRoom}
              className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-sky-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/50 border border-blue-300/20"
            >
              Create New Room
            </motion.button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700/70" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-neutral-900 text-gray-400 tracking-[0.25em] uppercase">
                  or join
                </span>
              </div>
            </div>

         
            <form onSubmit={handleJoinRoom} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="roomId"
                  className="block text-xs font-medium tracking-wide text-gray-300"
                >
                  Room ID
                </label>
                <div className="relative group">
                  <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-white/10 via-transparent to-white/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
                  <input
                    id="roomId"
                    type="text"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                    placeholder="ABC123"
                    className="relative w-full bg-gradient-to-br from-neutral-900/80 to-black/80 border border-gray-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-inner shadow-black/60"
                    maxLength={10}
                  />
                </div>
              </div>
              <motion.button
                type="submit"
                whileHover={roomId.trim() ? { y: -1 } : {}}
                whileTap={roomId.trim() ? { scale: 0.97 } : {}}
                className={`w-full font-semibold py-3 px-4 rounded-xl transition-all duration-200 border ${
                  roomId.trim()
                    ? 'bg-neutral-800 hover:bg-neutral-700 border-white/10 text-white shadow-lg shadow-black/40'
                    : 'bg-neutral-900 border-neutral-800 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!roomId.trim()}
              >
                Join Room
              </motion.button>
            </form>
          </div>

          <div className="pt-5 border-t border-gray-800/80">
            <p className="text-[11px] text-gray-500 text-center">
              Demonstrating WebRTC signaling, STUN/TURN based NAT traversal, and fully peer-to-peer media streams.
            </p>
          </div>
        </motion.div>

      
       <motion.div
  initial={{ opacity: 0, x: 30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
  className="relative h-80 md:h-96 lg:h-[28rem] rounded-3xl" 
>
  {/* Enhanced glow accents */}
  <div className="pointer-events-none absolute -inset-24 " />

  <div className="relative h-full">
    <Canvas 
      camera={{ position: [4, 4, 4], fov: 45 }} 
      className="rounded-3xl overflow-hidden "
    >
      <ambientLight intensity={0.6} />
      <directionalLight 
        position={[6, 6, 6]} 
        intensity={1.8} 
        castShadow 
      />
      <directionalLight 
        position={[-5, -4, -3]} 
        intensity={0.8} 
        color="#60a5fa" 
      />
      <pointLight 
        position={[0, 2, 5]} 
        intensity={1.2} 
        color="#3b82f6" 
      />
      
      <FloatingCube />
      
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.2}
      />
    </Canvas>

   
  </div>
</motion.div>

      </div>
    </div>
  );
};
