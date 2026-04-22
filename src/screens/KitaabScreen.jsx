import { useState } from 'react';
import { Search, Star, Clock } from 'lucide-react';
import { books } from '../data/mockData';
import KitaabDetailScreen from './KitaabDetailScreen';

export default function KitaabScreen() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [query, setQuery] = useState('');

  if (selectedBook) {
    return <KitaabDetailScreen book={selectedBook} onBack={() => setSelectedBook(null)} />;
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="screen-header">
        <h1>
          <span style={{ color: 'var(--green-light)' }}>كتاب</span>
          {' '}KITAAB
        </h1>
        <span className="pill pill-green">5 كتب</span>
      </div>

      {/* Search */}
      <div className="search-bar">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder="ابحث عن كتاب... Rechercher..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          id="kitaab-search"
        />
      </div>

      {/* Hero Banner */}
      <div style={{
        margin: '0 20px 20px',
        padding: '20px',
        background: 'linear-gradient(135deg, var(--green) 0%, #0a2e0c 100%)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(76,175,80,0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: -10, top: -10,
          fontSize: 80, opacity: 0.12, lineHeight: 1,
        }}>كتاب</div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 11, color: 'var(--green-light)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5 }}>
            المكتبة الصوتية
          </p>
          <p style={{ fontSize: 17, fontWeight: 800, marginTop: 4, marginBottom: 8 }}>
            اسمع الكتب بصوت الدارجة
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
            3 أوضاع عرض • تحكم بالصوت • بدون انترنت
          </p>
        </div>
      </div>

      {/* Books List */}
      <p className="section-title">الكتب المتاحة</p>
      <div style={{ paddingBottom: 8 }}>
        {books.map((book, i) => (
          <div
            key={book.id}
            className="card"
            style={{ margin: '0 20px 12px', cursor: 'pointer', animationDelay: `${i * 0.06}s` }}
            onClick={() => setSelectedBook(book)}
          >
            <div style={{ display: 'flex', gap: 14, padding: '14px 16px' }}>
              {/* Cover */}
              <div style={{
                width: 72, height: 96, borderRadius: 8,
                overflow: 'hidden', flexShrink: 0,
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
              }}>
                <img
                  src={book.cover}
                  alt={book.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 15, fontWeight: 800, marginBottom: 3, lineHeight: 1.3 }}>
                  {book.title}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
                  {book.authorFr}
                </p>
                <p style={{
                  fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5,
                  display: '-webkit-box', WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>
                  {book.summaryFr}
                </p>
                <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--gold-light)' }}>
                    <Star size={11} fill="currentColor" /> {book.rating}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--text-muted)' }}>
                    <Clock size={11} /> {book.duration}
                  </span>
                  {book.tags.slice(0,2).map(t => (
                    <span key={t} className="pill pill-green" style={{ fontSize: 10, padding: '2px 6px' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
