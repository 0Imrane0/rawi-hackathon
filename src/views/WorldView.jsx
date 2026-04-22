import { useState, useRef, useEffect } from 'react';
import { Search, List, Wifi, Maximize2 } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';
import { circles } from '../data/mockData';
import worldImg from '../assets/world.png';

const LIVE_STATS = { online: 42, stories: 6, books: 500 };

// Fireflies Component for ambient cinematic effect
const Fireflies = () => {
  const [fireflies, setFireflies] = useState([]);
  
  useEffect(() => {
    // Generate 30 random fireflies
    const flies = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
      size: 1 + Math.random() * 2
    }));
    setFireflies(flies);
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {fireflies.map(fly => (
        <motion.div
          key={fly.id}
          style={{
            position: 'absolute',
            left: `${fly.x}%`,
            top: `${fly.y}%`,
            width: fly.size,
            height: fly.size,
            borderRadius: '50%',
            backgroundColor: '#FFD54F',
            boxShadow: '0 0 8px 2px rgba(255, 213, 79, 0.6)'
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, (Math.random() - 0.5) * 20, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: fly.duration,
            repeat: Infinity,
            delay: fly.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default function WorldView({ onCircleSelect, onSearchOpen, onToggleMode }) {
  const containerRef = useRef(null);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#060f07' }} ref={containerRef}>
      
      {/* ── Draggable & Zooming World Map ── */}
      <motion.div
        drag
        dragConstraints={containerRef}
        dragElastic={0.2}
        initial={{ scale: 1.6, opacity: 0, y: -100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }} // Cinematic ease out
        style={{
          position: 'absolute',
          width: '160vw', // Making it larger than screen so it's draggable
          height: '160vh',
          left: '-30vw',  // Center initially
          top: '-30vh',
          cursor: 'grab',
        }}
        whileTap={{ cursor: 'grabbing' }}
      >
        <img
          src={worldImg}
          alt="Jemaa el-Fna — RAWI World"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          draggable="false"
        />

        {/* Cinematic darkness vignette around the map */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at center, transparent 30%, rgba(6,15,7,0.7) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Fireflies ambient effect */}
        <Fireflies />

        {/* ── Circle Markers ── */}
        {circles.map((circle) => (
          <motion.button
            key={circle.id}
            id={`circle-marker-${circle.name}`}
            onClick={(e) => {
              e.stopPropagation(); // Prevent drag from triggering click if possible
              onCircleSelect(circle);
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 + circle.id * 0.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'absolute',
              left: `${circle.mapX}%`,
              top: `${circle.mapY}%`,
              transform: 'translate(-50%, -50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              padding: 8,
              zIndex: 5,
            }}
          >
            {/* Outer pulse ring */}
            <div style={{
              position: 'absolute',
              width: 56, height: 56,
              borderRadius: '50%',
              border: `2px solid ${circle.colorLight}`,
              opacity: 0.5,
              animation: `pulse-ring 2s ease-in-out ${circle.id * 0.3}s infinite`,
            }} />
            {/* Main dot */}
            <div style={{
              width: 44, height: 44,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${circle.colorLight} 0%, ${circle.color} 100%)`,
              border: '2.5px solid rgba(255,255,255,0.8)',
              boxShadow: `0 0 20px ${circle.glow}, 0 4px 12px rgba(0,0,0,0.6)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
              animation: circle.live ? `pulse-dot 2s ease-in-out ${circle.id * 0.3}s infinite` : 'none',
            }}>
              {circle.emoji}
            </div>
            {/* Label */}
            <div style={{
              background: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(8px)',
              border: `1px solid ${circle.color}88`,
              borderRadius: 12,
              padding: '4px 10px',
              fontSize: 11, fontWeight: 800,
              color: 'white',
              whiteSpace: 'nowrap',
              lineHeight: 1.3,
              textAlign: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
            }}>
              <div>#{circle.name}</div>
              <div style={{ color: circle.colorLight, fontSize: 9 }}>
                {circle.live ? '🔴 LIVE' : `${circle.members}👥`}
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* ── Fixed UI Layer (Gradient overlays) ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(15,30,16,0.7) 0%, transparent 20%, transparent 75%, rgba(15,30,16,0.9) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Top Bar ── */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          display: 'flex', gap: 8, padding: '10px 16px',
          zIndex: 10,
        }}
      >
        <button
          onClick={onSearchOpen}
          id="world-search-btn"
          style={{
            flex: 1, display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(15,30,16,0.85)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12,
            color: 'rgba(255,255,255,0.55)', padding: '10px 14px',
            fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)',
          }}
        >
          <Search size={15} />
          ابحث عن كتاب أو حلقة...
        </button>
        <button
          onClick={onToggleMode}
          id="world-list-btn"
          style={{
            width: 42, height: 42, borderRadius: 12, flexShrink: 0,
            background: 'rgba(15,30,16,0.85)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
          title="List View"
        >
          <List size={18} />
        </button>
      </motion.div>

      {/* Drag Indicator Tooltip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ delay: 2.5, duration: 4, times: [0, 0.2, 0.8, 1] }}
        style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          color: 'white', padding: '8px 16px', borderRadius: 20,
          fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8,
          pointerEvents: 'none', zIndex: 5
        }}
      >
        <Maximize2 size={14} />
        Drag to explore
      </motion.div>

      {/* ── Live Stats Banner ── */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '16px 20px',
          zIndex: 10,
        }}
      >
        <div style={{
          background: 'rgba(15,30,16,0.88)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14,
          padding: '12px 16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--green-light)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
              جمعة الفنا — مباشر
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Wifi size={11} style={{ color: 'var(--green-light)' }} />
              <span style={{ fontSize: 10, color: 'var(--green-light)', fontWeight: 700 }}>Online</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📡 {LIVE_STATS.online} online</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>🎙️ {LIVE_STATS.stories} live</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📚 {LIVE_STATS.books} books</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
