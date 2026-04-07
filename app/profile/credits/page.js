'use client';
import { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import MobileNav from '../../components/layout/MobileNav';

export default function CreditsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const transactions = [
    { id: 1, desc: '每日登入獎勵', amount: '+5', type: 'earn', time: '今天 08:00', icon: '🎁', balance: 135 },
    { id: 2, desc: '音樂生成 — 夏日海灘派對', amount: '-5', type: 'spend', time: '今天 14:30', icon: '🎵', balance: 130 },
    { id: 3, desc: '作品「午夜城市」獲得 5 星評價', amount: '+5', type: 'earn', time: '昨天 22:15', icon: '⭐', balance: 135 },
    { id: 4, desc: '上傳作品獎勵', amount: '+2', type: 'earn', time: '昨天 20:00', icon: '📤', balance: 130 },
    { id: 5, desc: '影片生成 — 賽博龐克城市', amount: '-20', type: 'spend', time: '昨天 18:30', icon: '🎬', balance: 128 },
    { id: 6, desc: '每日登入獎勵', amount: '+5', type: 'earn', time: '昨天 08:00', icon: '🎁', balance: 148 },
    { id: 7, desc: '每週熱門前 10 獎勵', amount: '+50', type: 'earn', time: '上週日', icon: '🏆', balance: 143 },
    { id: 8, desc: '作品獲得 3 星評價', amount: '+3', type: 'earn', time: '上週六', icon: '⭐', balance: 93 },
    { id: 9, desc: '邀請好友 @小華 註冊', amount: '+20', type: 'earn', time: '上週五', icon: '👥', balance: 90 },
    { id: 10, desc: '音樂生成 — 星空下的獨白', amount: '-15', type: 'spend', time: '上週五', icon: '🎵', balance: 70 },
  ];

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">💎 積分明細</h1>
          <p className="page-subtitle">查看你的點數收支記錄</p>
        </div>

        {/* Stats Overview */}
        <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          <div className="stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(251, 191, 36, 0.08)' }} />
            <div className="stat-value" style={{ color: 'var(--accent-gold)' }}>💎 135</div>
            <div className="stat-label">目前餘額</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--accent-green)' }}>+90</div>
            <div className="stat-label">本月獲得</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--accent-red)' }}>-40</div>
            <div className="stat-label">本月消耗</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--brand-light)' }}>12</div>
            <div className="stat-label">本月生成次數</div>
          </div>
        </div>

        {/* Earning Tips */}
        <div className="card-brand animate-fade-in stagger-2" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '2.5rem' }}>💡</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '4px' }}>如何獲得更多點數？</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              每日登入 +5 · 上傳作品 +2 · 獲得⭐評分 +1~5 · 每週上榜 +50 · 邀請好友 +20 · 
              <a href="/profile/membership" style={{ color: 'var(--brand-light)', fontWeight: 500 }}>或升級會員獲得更多</a>
            </div>
          </div>
        </div>

        {/* Transaction List */}
        <div className="card animate-slide-up stagger-3" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>交易記錄</h3>
            <select style={{ fontSize: '0.75rem', padding: '4px 12px', borderRadius: 'var(--radius-full)', minWidth: '100px' }}>
              <option>全部</option>
              <option>收入</option>
              <option>支出</option>
            </select>
          </div>
          {transactions.map((item, i) => (
            <div key={item.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '14px 20px',
              borderBottom: i < transactions.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              transition: 'background 0.15s',
              cursor: 'default',
            }} className="chart-item" >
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
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{item.time}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  color: item.type === 'earn' ? 'var(--accent-green)' : 'var(--accent-red)',
                }}>
                  {item.amount} 💎
                </div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
                  餘額 {item.balance}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button className="btn btn-secondary">載入更多記錄</button>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
