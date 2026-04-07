'use client';
import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import MobileNav from './components/layout/MobileNav';
import WorkGrid from './components/works/WorkGrid';

export default function HomePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    if (window.innerWidth <= 1024) {
      setMobileMenuOpen(!mobileMenuOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={handleMenuToggle} />
      <Sidebar collapsed={sidebarCollapsed} />
      {mobileMenuOpen && (
        <div className="overlay" onClick={() => setMobileMenuOpen(false)} style={{ zIndex: 150 }} />
      )}

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Hero Banner */}
        <div className="animate-fade-in" style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.08))',
          border: '1px solid rgba(139, 92, 246, 0.2)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px',
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--brand-light)', marginBottom: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>
              🎁 每日免費點數
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.5px' }}>
              歡迎回來！今日已領取 <span style={{ color: 'var(--accent-gold)' }}>+5 💎</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: '20px' }}>
              你今天還有 <strong style={{ color: 'var(--text-primary)' }}>130 點</strong> 可以使用，趕快開始創作吧！
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="/studio/music">
                <button className="btn btn-primary">🎵 生成音樂</button>
              </a>
              <a href="/studio/video">
                <button className="btn btn-secondary">🎬 生成影片</button>
              </a>
            </div>
          </div>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-10%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent)',
            pointerEvents: 'none',
          }} />
        </div>

        {/* Filter Chips */}
        <div className="chip-group">
          <span className="chip active">全部</span>
          <span className="chip">🎵 音樂</span>
          <span className="chip">🎬 影片</span>
          <span className="chip">🔥 熱門</span>
          <span className="chip">✨ AI 生成</span>
          <span className="chip">🎸 搖滾</span>
          <span className="chip">🎹 古典</span>
          <span className="chip">🎤 流行</span>
          <span className="chip">🎧 電子</span>
          <span className="chip">🌙 Lo-fi</span>
        </div>

        {/* Trending Section */}
        <WorkGrid title="🔥 熱門推薦" showAll />

        <div style={{ height: '32px' }} />

        {/* Latest Section */}
        <WorkGrid title="🆕 最新上傳" showAll />
      </main>

      <MobileNav />
    </div>
  );
}
