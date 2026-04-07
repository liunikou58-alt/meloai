'use client';
import Link from 'next/link';

export default function Topbar({ onMenuToggle }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          ☰
        </button>
        <Link href="/">
          <div className="topbar-logo">
            <div className="logo-icon">M</div>
            <span>MeloAI</span>
          </div>
        </Link>
      </div>

      <div className="topbar-center">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="搜尋音樂、影片、創作者..."
            id="global-search"
          />
        </div>
      </div>

      <div className="topbar-right">
        <Link href="/profile/credits">
          <div className="credit-badge">
            <span className="credit-icon">💎</span>
            <span className="credit-amount">135</span>
          </div>
        </Link>

        <button className="topbar-btn" aria-label="Notifications">
          🔔
          <span className="notification-dot" />
        </button>

        <Link href="/studio/music">
          <button className="btn btn-primary btn-sm" style={{ gap: '4px' }}>
            <span>✨</span>
            <span>創作</span>
          </button>
        </Link>

        <Link href="/profile">
          <div className="avatar-btn" style={{ background: 'linear-gradient(135deg, var(--brand-primary), var(--accent-pink))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 700, color: 'white' }}>
            U
          </div>
        </Link>
      </div>
    </header>
  );
}
