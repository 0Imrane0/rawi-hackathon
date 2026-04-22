import { useState, useRef } from 'react';
import { ChevronLeft, Play, Pause, Mic, Heart } from 'lucide-react';
import RecordingScreen from './RecordingScreen';

export default function CircleDetailScreen({ circle, onBack }) {
  const [playingId, setPlayingId] = useState(null);
  const [showRecording, setShowRecording] = useState(false);
  const [toast, setToast] = useState(null);
  const [likedStories, setLikedStories] = useState({});
  const utterRef = useRef(null);

  const showToast = (msg, color = 'var(--green-light)') => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  };

  const playStory = (story) => {
    if (playingId === story.id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(story.text);
    utt.lang = 'ar-MA';
    utt.rate = 0.95;
    utt.onend = () => setPlayingId(null);
    utterRef.current = utt;
    window.speechSynthesis.speak(utt);
    setPlayingId(story.id);
  };

  const toggleLike = (storyId) => {
    setLikedStories(prev => ({ ...prev, [storyId]: !prev[storyId] }));
    if (!likedStories[storyId]) showToast('❤️ أعجبك هذا الحكاية!', 'var(--red-light)');
  };

  if (showRecording) {
    return (
      <RecordingScreen
        circle={circle}
        onBack={() => setShowRecording(false)}
        onSent={() => {
          setShowRecording(false);
          showToast(`✅ قصتك وصلت لـ #${circle.name}!`);
        }}
      />
    );
  }

  return (
    <div className="fade-in" style={{ position: 'relative' }}>
      {/* Header */}
      <div className="screen-header" style={{ background: `linear-gradient(180deg, ${circle.color}44 0%, transparent 100%)` }}>
        <button className="back-btn" onClick={() => { window.speechSynthesis.cancel(); onBack(); }}>
          <ChevronLeft size={20} />
        </button>
        <h1 style={{ color: circle.colorLight }}>#{circle.name} {circle.nameArabic}</h1>
      </div>

      {/* Circle Info */}
      <div style={{
        margin: '0 20px 20px',
        padding: '16px',
        background: `${circle.color}18`,
        border: `1px solid ${circle.color}33`,
        borderRadius: 'var(--radius-md)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: `${circle.color}33`,
            border: `2px solid ${circle.color}55`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 30,
          }}>
            {circle.emoji}
          </div>
          <div>
            <p style={{ fontSize: 18, fontWeight: 900 }}>#{circle.name}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{circle.descriptionFr}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>👥 {circle.members} membres</span>
          <span>🎙️ {circle.stories.length} histoires</span>
          <span>🌐 Réseau local actif</span>
        </div>
      </div>

      {/* Stories */}
      <p className="section-title">القصص — Histoires</p>
      <div className="card" style={{ margin: '0 20px 20px' }}>
        {circle.stories.map((story, i) => (
          <div
            key={story.id}
            className="story-item"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <button
              className="story-play-btn btn"
              style={{
                background: playingId === story.id ? `${circle.color}` : `${circle.color}33`,
                color: 'white',
              }}
              onClick={() => playStory(story)}
              id={`play-story-${story.id}`}
            >
              {playingId === story.id
                ? <Pause size={16} fill="white" />
                : <Play  size={16} fill="white" style={{ marginLeft: 2 }} />
              }
            </button>

            <div className="story-info" onClick={() => playStory(story)}>
              <p className="story-title">{story.title}</p>
              <p className="story-meta">
                {story.authorAvatar} {story.author} · {story.duration}
              </p>
              {playingId === story.id && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <div className="waveform" style={{ height: 16 }}>
                    {[...Array(5)].map((_, k) => (
                      <div key={k} className="wave-bar" style={{ width: 2, background: circle.colorLight }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 10, color: circle.colorLight, fontWeight: 700 }}>جاري التشغيل</span>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
              <button
                onClick={() => toggleLike(story.id)}
                style={{
                  background: 'none',
                  color: likedStories[story.id] ? 'var(--red-light)' : 'var(--text-faint)',
                  display: 'flex', alignItems: 'center', gap: 3,
                  fontSize: 11, fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 8,
                }}
                id={`like-story-${story.id}`}
              >
                <Heart size={13} fill={likedStories[story.id] ? 'currentColor' : 'none'} />
                {story.likes + (likedStories[story.id] ? 1 : 0)}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Record Button */}
      <div style={{ padding: '0 20px 20px' }}>
        <button
          className="btn btn-red w-full"
          style={{ fontSize: 16, padding: '16px', borderRadius: 'var(--radius-md)' }}
          onClick={() => setShowRecording(true)}
          id="halqa-record-btn"
        >
          <Mic size={20} />
          🎙️ سجّل قصتك — Enregistrer
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast" style={{ borderColor: toast.color, color: toast.color, boxShadow: `0 0 20px ${toast.color}44` }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
