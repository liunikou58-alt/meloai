'use client';
import { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import MobileNav from '../../components/layout/MobileNav';

export default function MusicStudioPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [style, setStyle] = useState('pop');
  const [duration, setDuration] = useState('30');
  const [isGenerating, setIsGenerating] = useState(false);
  const [lyrics, setLyrics] = useState('');
  const [prompt, setPrompt] = useState('');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const historyItems = [
    { id: 1, title: '夏日海灘派對', status: 'completed', time: '今天 14:30', cost: 5, gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    { id: 2, title: '雨中漫步', status: 'completed', time: '今天 13:15', cost: 15, gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
    { id: 3, title: '午後陽光', status: 'completed', time: '昨天 20:00', cost: 5, gradient: 'linear-gradient(135deg, #ffecd2, #fcb69f)' },
  ];

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">🎵 AI 音樂工作台</h1>
          <p className="page-subtitle">使用 Suno AI 生成你的專屬音樂</p>
        </div>

        <div className="studio-layout animate-slide-up">
          {/* Left Panel - Tool Selection */}
          <div className="studio-sidebar">
            <a href="/studio/music">
              <div className="studio-tool-btn active">
                <div className="studio-tool-icon music">🎵</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>音樂生成</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Powered by Suno</div>
                </div>
              </div>
            </a>
            <a href="/studio/video">
              <div className="studio-tool-btn">
                <div className="studio-tool-icon video">🎬</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>影片生成</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Powered by Kling</div>
                </div>
              </div>
            </a>

            {/* Generation History */}
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '12px', padding: '0 4px' }}>
                生成歷史
              </div>
              {historyItems.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                  marginBottom: '4px',
                }} className="sidebar-item">
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: item.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.875rem',
                    flexShrink: 0,
                  }}>🎵</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
                      {item.time} · {item.cost} 💎
                    </div>
                  </div>
                  <span className="badge badge-green">✓</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel - Generation Form */}
          <div className="studio-main">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>創作新音樂</h2>
              <div className="credit-badge">
                <span className="credit-icon">💎</span>
                <span className="credit-amount">135</span>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>可用</span>
              </div>
            </div>

            <div className="studio-form-group">
              <label className="studio-form-label">音樂描述 *</label>
              <textarea
                placeholder="描述你想要的音樂風格、情感、場景...&#10;例如：一首溫暖的鋼琴曲，適合冬日午後在咖啡廳閱讀時聆聽"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                style={{ minHeight: '120px' }}
              />
            </div>

            <div className="studio-form-group">
              <label className="studio-form-label">歌詞（選填）</label>
              <textarea
                placeholder="輸入你的歌詞，留空則生成純音樂...&#10;支援中文和英文歌詞"
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                style={{ minHeight: '100px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="studio-form-group">
                <label className="studio-form-label">音樂風格</label>
                <select value={style} onChange={(e) => setStyle(e.target.value)}>
                  <option value="pop">🎤 流行 Pop</option>
                  <option value="rock">🎸 搖滾 Rock</option>
                  <option value="electronic">🎧 電子 Electronic</option>
                  <option value="jazz">🎷 爵士 Jazz</option>
                  <option value="classical">🎹 古典 Classical</option>
                  <option value="lofi">🌙 Lo-fi</option>
                  <option value="rnb">💜 R&B</option>
                  <option value="hiphop">🎤 嘻哈 Hip-Hop</option>
                  <option value="ambient">🌊 氛圍 Ambient</option>
                  <option value="country">🤠 鄉村 Country</option>
                </select>
              </div>

              <div className="studio-form-group">
                <label className="studio-form-label">時長</label>
                <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                  <option value="30">30 秒（基礎 · 5 💎）</option>
                  <option value="60">60 秒（標準 · 10 💎）</option>
                  <option value="120">2 分鐘（進階 · 15 💎）</option>
                </select>
              </div>
            </div>

            <div className="studio-cost">
              <span className="studio-cost-label">本次消耗</span>
              <span className="studio-cost-value">
                {duration === '30' ? '5' : duration === '60' ? '10' : '15'} 💎
              </span>
            </div>

            <button
              className="btn btn-primary btn-lg w-full"
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{
                opacity: isGenerating ? 0.7 : 1,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {isGenerating ? (
                <>
                  <span style={{ animation: 'pulse-glow 1.5s infinite' }}>⏳</span>
                  AI 正在創作中...
                </>
              ) : (
                <>🚀 開始生成</>
              )}
            </button>

            {isGenerating && (
              <div style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>生成進度</span>
                  <span style={{ color: 'var(--brand-light)' }}>正在分析風格...</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '35%', animation: 'shimmer 2s infinite' }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
