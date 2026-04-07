'use client';
import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import MobileNav from '../components/layout/MobileNav';

export default function UploadPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [workType, setWorkType] = useState('music');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">📤 上傳作品</h1>
          <p className="page-subtitle">分享你的創作，獲得社群回饋與積分獎勵</p>
        </div>

        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          {/* Upload Zone */}
          <div
            className={`upload-zone animate-slide-up`}
            style={{
              borderColor: dragOver ? 'var(--brand-primary)' : undefined,
              background: dragOver ? 'var(--brand-subtle)' : undefined,
              marginBottom: '24px',
            }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); setUploaded(true); }}
            onClick={() => setUploaded(true)}
          >
            <div className="upload-icon">{uploaded ? '✅' : '☁️'}</div>
            <div className="upload-text">
              {uploaded ? '檔案已選擇：my-song.mp3' : '點擊或拖拽檔案到這裡'}
            </div>
            <div className="upload-hint">
              🎵 音樂：MP3, WAV, FLAC（最大 50MB）<br/>
              🎬 影片：MP4, MOV, WebM（最大 500MB）
            </div>
          </div>

          {/* Work Type Selection */}
          <div className="studio-form-group">
            <label className="studio-form-label">作品類型</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { key: 'music', icon: '🎵', label: '音樂' },
                { key: 'video', icon: '🎬', label: '影片' },
              ].map(t => (
                <div
                  key={t.key}
                  onClick={() => setWorkType(t.key)}
                  style={{
                    flex: 1,
                    padding: '16px',
                    borderRadius: 'var(--radius-lg)',
                    border: workType === t.key ? '2px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                    background: workType === t.key ? 'var(--brand-subtle)' : 'var(--bg-secondary)',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{t.icon}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{t.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="studio-form-group">
            <label className="studio-form-label">作品標題 *</label>
            <input
              type="text"
              placeholder="為你的作品取個名字"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>

          <div className="studio-form-group">
            <label className="studio-form-label">作品描述</label>
            <textarea
              placeholder="描述這個作品的靈感、風格、使用的 AI 工具等等..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              style={{ width: '100%', minHeight: '100px' }}
            />
          </div>

          <div className="studio-form-group">
            <label className="studio-form-label">標籤</label>
            <input
              type="text"
              placeholder="用逗號分隔，例如：AI音樂, Lo-fi, 鋼琴"
              style={{ width: '100%' }}
            />
          </div>

          {/* Reward Info */}
          <div className="card-brand" style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ fontSize: '2rem' }}>🎁</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '2px' }}>上傳獎勵</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  每上傳一個作品可獲得 <strong style={{ color: 'var(--accent-gold)' }}>+2 💎</strong>，
                  作品被評星還能獲得更多積分！（每日上限 5 次）
                </div>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-lg w-full">
            📤 發布作品
          </button>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
