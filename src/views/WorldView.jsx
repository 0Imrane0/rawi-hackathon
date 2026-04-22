import { Search, List, Wifi } from 'lucide-react';
import { circles } from '../data/mockData';
import worldImg from '../assets/world.png';

const LIVE_STATS = { online: 42, stories: 6, books: 500 };

export default function WorldView({ onCircleSelect, onSearchOpen, onToggleMode }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* ── World Image ── */}
      <img
        src={worldImg}
        alt="Jemaa el-Fna — RAWI World"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* ── Gradient overlays ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(15,30,16,0.65) 0%, transparent 25%, transparent 65%, rgba(15,30,16,0.85) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Circle Markers ── */}
      {circles.map((circle) => (
        <button
          key={circle.id}
          id={`circle-marker-${circle.name}`}
          onClick={() => onCircleSelect(circle)}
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
            boxShadow: `0 0 16px ${circle.glow}, 0 2px 8px rgba(0,0,0,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
            animation: circle.live ? `pulse-dot 2s ease-in-out ${circle.id * 0.3}s infinite` : 'none',
          }}>
            {circle.emoji}
          </div>
          {/* Label */}
          <div style={{
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(6px)',
            border: `1px solid ${circle.color}66`,
            borderRadius: 10,
            padding: '3px 8px',
            fontSize: 10, fontWeight: 800,
            color: 'white',
            whiteSpace: 'nowrap',
            lineHeight: 1.3,
            textAlign: 'center',
          }}>
            <div>#{circle.name}</div>
            <div style={{ color: circle.colorLight, fontSize: 9 }}>
              {circle.live ? '🔴 LIVE' : `${circle.members}👥`}
            </div>
          </div>
        </button>
      ))}

      {/* ── Top Bar ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        display: 'flex', gap: 8, padding: '10px 16px',
        zIndex: 10,
      }}>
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
      </div>

      {/* ── Live Stats Banner ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '16px 20px',
        zIndex: 10,
      }}>
        <div style={{
          background: 'rgba(15,30,16,0.88)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14,
          padding: '12px 16px',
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
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>🎙️ {LIVE_STATS.stories} stories live</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📚 {LIVE_STATS.books} books</span>
          </div>
        </div>
      </div>
    </div>
  );
}
