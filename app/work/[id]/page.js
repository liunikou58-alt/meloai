'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import MobileNav from '../../components/layout/MobileNav';

export default function WorkDetailPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Mock work data
  const work = {
    id: '1',
    title: '午夜城市漫步 — Lo-fi Chill Beat',
    type: 'music',
    description: '深夜獨自走在城市街道上，霓虹燈映照著潮濕的路面。這首 Lo-fi 節拍捕捉了那種寧靜又帶著一絲孤獨的氛圍，適合深夜工作、讀書或者只是放空。使用 Suno AI 生成的基礎旋律，後續加入了環境音效和混音處理。',
    author: '音樂旅人',
    authorBio: 'AI 音樂創作者 | 用演算法尋找旋律之美',
    rating: 4.8,
    ratingCount: 234,
    views: 12400,
    likes: 567,
    createdAt: '2026-04-02',
    duration: '3:24',
    tags: ['Lo-fi', 'Chill', 'AI Music', '深夜', '城市'],
    source: 'ai_generated',
    aiTool: 'Suno AI',
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
  };

  const comments = [
    { id: 1, author: '夜貓子DJ', content: '這首真的太有感覺了！完美的深夜背景音樂 🌙', time: '3 小時前', stars: 5, avatar: '🎧' },
    { id: 2, author: '咖啡控', content: '在咖啡廳工作時聽到這首，直接循環了一整天', time: '5 小時前', stars: 5, avatar: '☕' },
    { id: 3, author: '音頻實驗室', content: 'Lo-fi 的質感拿捏得很好，環境音效的加入很加分', time: '1 天前', stars: 4, avatar: '🔬' },
    { id: 4, author: '旋律收集家', content: '可以分享一下用了什麼 prompt 嗎？想學習！', time: '2 天前', stars: 4, avatar: '📚' },
  ];

  const relatedWorks = [
    { id: '2', title: '雨後的咖啡廳', author: 'CoffeeBeats', rating: 4.7, gradient: 'linear-gradient(135deg, #c79081, #dfa579)' },
    { id: '3', title: '繁星之下', author: '星際旅者', rating: 4.9, gradient: 'linear-gradient(135deg, #1a2980, #26d0ce)' },
    { id: '4', title: '東京夜雨', author: 'NeonWave', rating: 4.7, gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
  ];

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
          {/* Main Content */}
          <div>
            {/* Player / Thumbnail */}
            <div className="animate-fade-in" style={{
              position: 'relative',
              width: '100%',
              paddingBottom: '56.25%',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              marginBottom: '20px',
              background: work.gradient,
              cursor: 'pointer',
            }} onClick={() => setIsPlaying(!isPlaying)}>
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
              }}>
                <div style={{ fontSize: '5rem' }}>🎵</div>
                <div style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.5)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  transition: 'transform 0.3s',
                  transform: isPlaying ? 'scale(0.9)' : 'scale(1)',
                }}>
                  {isPlaying ? '⏸️' : '▶️'}
                </div>
                {isPlaying && (
                  <div style={{ display: 'flex', gap: '3px', alignItems: 'end', height: '24px' }}>
                    {[...Array(12)].map((_, i) => (
                      <div key={i} style={{
                        width: '4px',
                        background: 'rgba(255,255,255,0.7)',
                        borderRadius: '2px',
                        animation: `equalizer 0.${4 + (i % 5)}s ease infinite alternate`,
                        height: `${8 + Math.random() * 16}px`,
                      }} />
                    ))}
                  </div>
                )}
              </div>
              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                padding: '4px 8px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(0,0,0,0.7)',
                fontSize: '0.8125rem',
                fontWeight: 600,
              }}>
                {work.duration}
              </div>
            </div>

            {/* Work Info */}
            <div className="animate-fade-in stagger-2">
              <h1 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '12px', lineHeight: 1.3 }}>
                {work.title}
              </h1>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  <span>{work.views.toLocaleString()} 次觀看</span>
                  <span>⭐ {work.rating}（{work.ratingCount} 評分）</span>
                  <span>{work.createdAt}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-secondary btn-sm">❤️ {work.likes}</button>
                  <button className="btn btn-secondary btn-sm">📤 分享</button>
                  <button className="btn btn-secondary btn-sm">📌 收藏</button>
                </div>
              </div>

              {/* Author Card */}
              <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: work.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'white',
                  flexShrink: 0,
                }}>
                  {work.author.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: '2px' }}>{work.author}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{work.authorBio}</div>
                </div>
                <button className="btn btn-primary btn-sm">追蹤</button>
              </div>

              {/* Description */}
              <div className="card" style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {work.description}
                </p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
                  {work.tags.map(tag => (
                    <span key={tag} className="chip" style={{ padding: '4px 12px', fontSize: '0.75rem' }}>#{tag}</span>
                  ))}
                </div>
                <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-brand">✨ {work.aiTool}</span>
                  <span className="badge badge-green">AI 生成</span>
                </div>
              </div>

              {/* Rate This Work */}
              <div className="card" style={{ marginBottom: '24px', textAlign: 'center', padding: '24px' }}>
                <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px' }}>為這個作品評分</div>
                <div className="star-rating star-rating-large" style={{ justifyContent: 'center' }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      className={`star ${star <= (hoverRating || userRating) ? 'filled' : ''}`}
                      onClick={() => setUserRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      ★
                    </span>
                  ))}
                </div>
                {userRating > 0 && (
                  <div style={{ marginTop: '8px', fontSize: '0.8125rem', color: 'var(--accent-green)' }}>
                    ✓ 你給了 {userRating} 顆星，創作者將獲得 +{userRating} 💎
                  </div>
                )}
              </div>

              {/* Comments */}
              <div>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '16px' }}>
                  💬 留言 ({comments.length})
                </h2>
                
                {/* Comment Input */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--brand-primary), var(--accent-pink))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: 'white', flexShrink: 0,
                  }}>U</div>
                  <input type="text" placeholder="寫下你的想法..." style={{ flex: 1 }} />
                </div>

                {comments.map(comment => (
                  <div key={comment.id} style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '20px',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: 'var(--bg-tertiary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem', flexShrink: 0,
                    }}>{comment.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.8125rem' }}>{comment.author}</span>
                        <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{comment.time}</span>
                        <span style={{ fontSize: '0.6875rem', color: 'var(--accent-gold)' }}>⭐ {comment.stars}</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar — Related Works */}
          <div className="animate-fade-in stagger-3" style={{ position: 'sticky', top: 'calc(var(--topbar-height) + 24px)', alignSelf: 'start' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>相關推薦</h3>
            {relatedWorks.map(rw => (
              <Link href={`/work/${rw.id}`} key={rw.id}>
                <div style={{
                  display: 'flex',
                  gap: '12px',
                  marginBottom: '16px',
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                }}>
                  <div style={{
                    width: '160px',
                    height: '90px',
                    borderRadius: 'var(--radius-md)',
                    background: rw.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    flexShrink: 0,
                  }}>🎵</div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.3, marginBottom: '4px',
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {rw.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>{rw.author}</div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--accent-gold)' }}>⭐ {rw.rating}</div>
                  </div>
                </div>
              </Link>
            ))}

            {/* CTA Card */}
            <div className="card-brand" style={{ marginTop: '16px', padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>✨</div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px' }}>想創作類似的音樂？</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                使用 AI 工作台，5 點就能生成
              </div>
              <Link href="/studio/music">
                <button className="btn btn-primary btn-sm w-full">前往創作</button>
              </Link>
            </div>
          </div>
        </div>

        {/* CSS for equalizer animation */}
        <style jsx>{`
          @keyframes equalizer {
            0% { height: 4px; }
            100% { height: 20px; }
          }
        `}</style>
      </main>

      <MobileNav />
    </div>
  );
}
