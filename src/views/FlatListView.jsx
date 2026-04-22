import { useState } from 'react';
import { Search, Globe, ChevronRight, Wifi, WifiOff } from 'lucide-react';
import { circles, books } from '../data/mockData';

export default function FlatListView({ onCircleSelect, onBookSelect, onSearchOpen, onToggleMode }) {
  const [libraryQuery, setLibraryQuery] = useState('');
  const filtered = books.filter(b =>
    !libraryQuery || b.title.toLowerCase().includes(libraryQuery.toLowerCase()) || b.titleAr.includes(libraryQuery)
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', background: 'var(--dark)' }}>
      {/* Top bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 10, background: 'rgba(15,30,16,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)', padding: '10px 16px' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={onSearchOpen} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-muted)', padding: '9px 12px', cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 13 }}>
            <Search size={14} /> ابحث...
          </button>
          <button onClick={onToggleMode} id="flat-world-btn" style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'var(--green-glow)', border: '1px solid var(--green-mid)', borderRadius: 10, color: 'var(--green-light)', padding: '9px 12px', cursor: 'pointer', fontSize: 12, fontWeight: 800, fontFamily: 'var(--font)', whiteSpace: 'nowrap' }}>
            <Globe size={14} /> العالم
          </button>
        </div>
      </div>

      {/* Offline indicator */}
      <div style={{ margin: '12px 16px', padding: '10px 14px', background: 'rgba(230,81,0,0.1)', border: '1px solid rgba(230,81,0,0.25)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF7043', animation: 'pulse-dot 2s ease-in-out infinite', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 12, fontWeight: 700 }}>📡 بلوتوث — 3 أجهزة قريبة</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>500 كتاب متاح offline · آخر مزامنة: منذ ساعتين</p>
        </div>
        <button style={{ background: 'rgba(230,81,0,0.2)', border: '1px solid rgba(230,81,0,0.4)', color: '#FF7043', borderRadius: 8, fontSize: 11, fontWeight: 800, padding: '5px 10px', cursor: 'pointer', fontFamily: 'var(--font)' }}>
          Sync
        </button>
      </div>

      {/* Active Circles */}
      <p style={{ padding: '4px 16px 10px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5 }}>
        ⭕ الحلقات النشطة — {circles.length}
      </p>

      {circles.map((circle, i) => (
        <div
          key={circle.id}
          onClick={() => onCircleSelect(circle)}
          id={`flat-circle-${circle.name}`}
          className="fade-in"
          style={{
            margin: '0 16px 10px',
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 14, overflow: 'hidden', cursor: 'pointer',
            animationDelay: `${i * 0.05}s`,
            transition: 'transform 0.15s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: `${circle.color}14` }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${circle.color}33`, border: `2px solid ${circle.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
              {circle.emoji}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 16, fontWeight: 900, color: circle.colorLight }}>#{circle.name}</span>
                <span style={{ fontSize: 14 }}>{circle.nameAr}</span>
                {circle.live && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 8, background: `${circle.color}33`, color: circle.colorLight, fontWeight: 800 }}>🔴 LIVE</span>}
                {circle.offline && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 8, background: 'rgba(230,81,0,0.2)', color: '#FF7043', fontWeight: 800 }}>📡 Offline</span>}
              </div>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{circle.nameFr} · 👥 {circle.members}</p>
            </div>
            <ChevronRight size={18} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
          </div>
          {/* Latest story preview */}
          <div style={{ padding: '10px 16px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>
                {circle.live ? '🎙️ يُحكى الآن:' : '📼 آخر قصة:'}
              </p>
              <p style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {circle.currentStory.title}
              </p>
            </div>
            <div style={{ display: 'flex', gap: -4 }}>
              {circle.avatars.slice(0, 3).map((av, j) => (
                <div key={j} style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--surface-2)', border: '2px solid var(--dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, marginLeft: j > 0 ? -8 : 0 }}>{av}</div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Library */}
      <p style={{ padding: '12px 16px 10px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5 }}>
        📚 المكتبة — {books.length} كتب
      </p>

      {/* Library search */}
      <div style={{ position: 'relative', margin: '0 16px 12px' }}>
        <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
        <input
          value={libraryQuery}
          onChange={e => setLibraryQuery(e.target.value)}
          placeholder="ابحث عن كتاب..."
          id="flat-library-search"
          style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 13, padding: '10px 12px 10px 36px', boxSizing: 'border-box' }}
        />
      </div>

      {filtered.map((book, i) => (
        <div
          key={book.id}
          onClick={() => onBookSelect(book)}
          id={`flat-book-${book.id}`}
          style={{ margin: '0 16px 10px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', gap: 12, padding: '12px', cursor: 'pointer' }}
        >
          <img src={book.cover} alt={book.title} style={{ width: 52, height: 70, objectFit: 'cover', borderRadius: 8, flexShrink: 0, boxShadow: '0 4px 10px rgba(0,0,0,0.4)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 14, fontWeight: 800, marginBottom: 2 }}>{book.title}</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{book.author}</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{book.summaryAr}</p>
            <div style={{ marginTop: 8, fontSize: 10, color: 'var(--text-muted)' }}>
              ⭕ {circles.filter(c => book.relatedCircleIds?.includes(c.id)).map(c => `#${c.name}`).join(' · ') || 'ابحث في الحلقات'}
            </div>
          </div>
        </div>
      ))}

      <div style={{ height: 24 }} />
    </div>
  );
}
