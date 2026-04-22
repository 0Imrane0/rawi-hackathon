import { useState } from 'react';
import { Search, X, BookOpen, Users } from 'lucide-react';
import { books, circles } from '../data/mockData';

export default function SearchModal({ onClose, onBookSelect, onCircleSelect }) {
  const [query, setQuery] = useState('');

  const q = query.toLowerCase().trim();
  const matchedBooks = q ? books.filter(b => b.title.toLowerCase().includes(q) || b.titleAr.includes(q) || b.author.toLowerCase().includes(q) || b.tags?.some(t => t.includes(q))) : books.slice(0, 3);
  const matchedCircles = q ? circles.filter(c => c.name.toLowerCase().includes(q) || c.nameAr.includes(q) || c.nameFr.toLowerCase().includes(q)) : circles.slice(0, 3);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column' }}>
      {/* Backdrop */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }} onClick={onClose} />

      {/* Panel */}
      <div className="slide-up" style={{ position: 'absolute', inset: 0, background: 'var(--dark)', display: 'flex', flexDirection: 'column' }}>
        {/* Search input */}
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="ابحث عن كتاب أو حلقة..."
                id="search-input"
                style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--green-mid)', borderRadius: 12, color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 14, padding: '12px 12px 12px 38px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>
            <button onClick={onClose} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer', flexShrink: 0 }}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {/* Books */}
          <p style={{ padding: '14px 16px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
            <BookOpen size={11} style={{ display: 'inline', marginRight: 4 }} />
            كتب — {matchedBooks.length}
          </p>
          {matchedBooks.map(book => (
            <div key={book.id} onClick={() => onBookSelect(book)} id={`search-book-${book.id}`} style={{ display: 'flex', gap: 12, padding: '10px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border)' }}>
              <img src={book.cover} alt={book.title} style={{ width: 44, height: 58, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 800 }}>{book.title}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{book.author}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4, marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{book.summaryAr}</p>
                <p style={{ fontSize: 10, color: 'var(--green-light)', marginTop: 6 }}>
                  ⭕ {circles.filter(c => book.relatedCircleIds?.includes(c.id)).map(c => `#${c.name}`).join(' · ')}
                </p>
              </div>
            </div>
          ))}

          {/* Circles */}
          <p style={{ padding: '14px 16px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
            <Users size={11} style={{ display: 'inline', marginRight: 4 }} />
            حلقات — {matchedCircles.length}
          </p>
          {matchedCircles.map(circle => (
            <div key={circle.id} onClick={() => onCircleSelect(circle)} id={`search-circle-${circle.name}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${circle.color}33`, border: `2px solid ${circle.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                {circle.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 900, color: circle.colorLight }}>#{circle.name}</span>
                  <span style={{ fontSize: 13 }}>{circle.nameAr}</span>
                  {circle.live && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 8, background: `${circle.color}33`, color: circle.colorLight, fontWeight: 800 }}>🔴 LIVE</span>}
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{circle.nameFr} · {circle.members} membres · {circle.currentStory.title}</p>
              </div>
            </div>
          ))}

          {query && matchedBooks.length === 0 && matchedCircles.length === 0 && (
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>🔍</p>
              <p style={{ fontSize: 14 }}>لم نجد نتائج لـ "{query}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
