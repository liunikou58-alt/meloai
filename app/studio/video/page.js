'use client';
import { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import MobileNav from '../../components/layout/MobileNav';

export default function VideoStudioPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mode, setMode] = useState('text');
  const [quality, setQuality] = useState('standard');
  const [duration, setDuration] = useState('5');
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 5000);
  };

  const getCost = () => {
    const base = quality === 'standard' ? 20 : 50;
    const mult = duration === '5' ? 1 : duration === '10' ? 1.5 : 2;
    return Math.round(base * mult);
  };

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">🎬 AI 影片工作台</h1>
          <p className="page-subtitle">使用 Kling AI 生成精彩影片</p>
        </div>

        <div className="studio-layout animate-slide-up">
          <div className="studio-sidebar">
            <a href="/studio/music">
              <div className="studio-tool-btn">
                <div className="studio-tool-icon music">🎵</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>音樂生成</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Powered by Suno</div>
                </div>
              </div>
            </a>
            <a href="/studio/video">
              <div className="studio-tool-btn active">
                <div className="studio-tool-icon video">🎬</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>影片生成</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Powered by Kling</div>
                </div>
              </div>
            </a>

            {/* Mode Selection */}
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '12px', padding: '0 4px' }}>
                生成模式
              </div>
              {[
                { key: 'text', icon: '📝', label: '文字轉影片', desc: '用文字描述生成影片' },
                { key: 'image', icon: '🖼️', label: '圖片轉影片', desc: '上傳圖片動態化' },
              ].map(m => (
                <div
                  key={m.key}
                  onClick={() => setMode(m.key)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    border: mode === m.key ? '1px solid var(--brand-primary)' : '1px solid transparent',
                    background: mode === m.key ? 'var(--brand-subtle)' : 'transparent',
                    marginBottom: '4px',
                    transition: 'all 0.15s',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{m.label}</div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="studio-main">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {mode === 'text' ? '📝 文字轉影片' : '🖼️ 圖片轉影片'}
              </h2>
              <div className="credit-badge">
                <span className="credit-icon">💎</span>
                <span className="credit-amount">135</span>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>可用</span>
              </div>
            </div>

            {mode === 'text' ? (
              <div className="studio-form-group">
                <label className="studio-form-label">影片描述 *</label>
                <textarea
                  placeholder="描述你想要生成的影片畫面...&#10;例如：一隻可愛的橘貓坐在窗台上，看著窗外的雨景，室內暖黃色燈光，電影感構圖"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  style={{ minHeight: '140px' }}
                />
              </div>
            ) : (
              <div className="studio-form-group">
                <label className="studio-form-label">上傳參考圖片 *</label>
                <div className="upload-zone" style={{ padding: '40px 20px' }}>
                  <div className="upload-icon">🖼️</div>
                  <div className="upload-text">點擊或拖拽上傳圖片</div>
                  <div className="upload-hint">支援 JPG, PNG, WebP · 最大 10MB</div>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="studio-form-group">
                <label className="studio-form-label">畫質</label>
                <select value={quality} onChange={(e) => setQuality(e.target.value)}>
                  <option value="standard">📺 標準畫質（720p）</option>
                  <option value="hd">📺 高畫質（1080p）</option>
                </select>
              </div>
              <div className="studio-form-group">
                <label className="studio-form-label">影片長度</label>
                <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                  <option value="5">5 秒</option>
                  <option value="10">10 秒</option>
                  <option value="15">15 秒</option>
                </select>
              </div>
            </div>

            {mode === 'text' && (
              <div className="studio-form-group">
                <label className="studio-form-label">負面提示（不想要的元素）</label>
                <input
                  type="text"
                  placeholder="例如：模糊, 變形, 低畫質, 文字水印"
                />
              </div>
            )}

            <div className="studio-cost">
              <span className="studio-cost-label">本次消耗</span>
              <span className="studio-cost-value">{getCost()} 💎</span>
            </div>

            <button
              className="btn btn-primary btn-lg w-full"
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{ opacity: isGenerating ? 0.7 : 1 }}
            >
              {isGenerating ? (
                <>⏳ AI 正在生成影片...</>
              ) : (
                <>🚀 開始生成</>
              )}
            </button>

            {isGenerating && (
              <div style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>生成進度</span>
                  <span style={{ color: 'var(--brand-light)' }}>正在渲染畫面...</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '25%', animation: 'shimmer 2s infinite' }} />
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '8px' }}>
                  預估時間：約 2-5 分鐘，請耐心等候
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
