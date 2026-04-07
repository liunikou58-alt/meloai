'use client';
import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import MobileNav from '../components/layout/MobileNav';
import WorkGrid, { MOCK_WORKS } from '../components/works/WorkGrid';

export default function ProfilePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('works');

  const stats = [
    { label: '作品', value: '28', icon: '📤' },
    { label: '總星星', value: '1,234', icon: '⭐' },
    { label: '點數', value: '135', icon: '💎' },
    { label: '上榜', value: '3', icon: '🏆' },
  ];

  const creditHistory = [
    { id: 1, desc: '每日登入獎勵', amount: '+5', type: 'earn', time: '今天 08:00', icon: '🎁' },
    { id: 2, desc: '音樂生成 — 夏日海灘派對', amount: '-5', type: 'spend', time: '今天 14:30', icon: '🎵' },
    { id: 3, desc: '作品獲得 5 星評價', amount: '+5', type: 'earn', time: '昨天 22:15', icon: '⭐' },
    { id: 4, desc: '上傳作品獎勵', amount: '+2', type: 'earn', time: '昨天 20:00', icon: '📤' },
    { id: 5, desc: '影片生成 — 賽博龐克', amount: '-20', type: 'spend', time: '昨天 18:30', icon: '🎬' },
    { id: 6, desc: '每日登入獎勵', amount: '+5', type: 'earn', time: '昨天 08:00', icon: '🎁' },
    { id: 7, desc: '每週熱門前 10 獎勵', amount: '+50', type: 'earn', time: '上週日', icon: '🏆' },
  ];

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Profile Header */}
        <div className="profile-header animate-fade-in">
          <div className="profile-avatar" style={{
            background: 'linear-gradient(135deg, var(--brand-primary), var(--accent-pink))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 800,
            color: 'white',
          }}>
            U
          </div>
          <div className="profile-info">
            <div className="profile-name">
              創作者小明
              <span className="badge badge-brand" style={{ marginLeft: '8px', verticalAlign: 'middle' }}>Pro 會員</span>
            </div>
            <div className="profile-bio">AI 音樂與影片創作愛好者 🎵 | 用數據譜寫旋律</div>
            <div className="profile-stats">
              {stats.map(s => (
                <div className="profile-stat" key={s.label}>
                  <div className="profile-stat-value">{s.icon} {s.value}</div>
                  <div className="profile-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {[
            { key: 'works', label: '我的作品' },
            { key: 'favorites', label: '收藏' },
            { key: 'credits', label: '積分明細' },
          ].map(tab => (
            <div
              key={tab.key}
              className={`tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </div>
          ))}
        </div>

        {activeTab === 'works' && (
          <div className="animate-fade-in">
            <WorkGrid works={MOCK_WORKS.slice(0, 4)} />
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="animate-fade-in">
            <WorkGrid works={MOCK_WORKS.slice(4, 8)} />
          </div>
        )}

        {activeTab === 'credits' && (
          <div className="animate-fade-in">
            {/* Credit Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
              <div className="stat-card">
                <div className="stat-value" style={{ color: 'var(--accent-gold)' }}>💎 135</div>
                <div className="stat-label">目前點數</div>
              </div>
              <div className="stat-card">
                <div className="stat-value" style={{ color: 'var(--accent-green)' }}>+67</div>
                <div className="stat-label">本週獲得</div>
              </div>
              <div className="stat-card">
                <div className="stat-value" style={{ color: 'var(--accent-red)' }}>-25</div>
                <div className="stat-label">本週消耗</div>
              </div>
            </div>

            {/* Transaction History */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>交易明細</h3>
              </div>
              {creditHistory.map((item, i) => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 20px',
                  borderBottom: i < creditHistory.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: item.type === 'earn' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.125rem',
                    flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.desc}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.time}</div>
                  </div>
                  <div style={{
                    fontSize: '0.9375rem',
                    fontWeight: 700,
                    color: item.type === 'earn' ? 'var(--accent-green)' : 'var(--accent-red)',
                  }}>
                    {item.amount} 💎
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
}
