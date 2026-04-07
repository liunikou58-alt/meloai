'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ collapsed, onToggle }) {
  const pathname = usePathname();

  const mainNav = [
    { icon: '🏠', label: '首頁', href: '/' },
    { icon: '🔥', label: '探索', href: '/explore' },
    { icon: '🏆', label: '排行榜', href: '/charts' },
  ];

  const studioNav = [
    { icon: '🎵', label: 'AI 音樂生成', href: '/studio/music' },
    { icon: '🎬', label: 'AI 影片生成', href: '/studio/video' },
    { icon: '📤', label: '上傳作品', href: '/upload' },
  ];

  const userNav = [
    { icon: '👤', label: '個人中心', href: '/profile' },
    { icon: '💎', label: '積分明細', href: '/profile/credits' },
    { icon: '👑', label: '會員方案', href: '/profile/membership' },
  ];

  const renderItem = (item) => {
    const isActive = pathname === item.href;
    return (
      <Link href={item.href} key={item.href}>
        <div className={`sidebar-item ${isActive ? 'active' : ''}`}>
          <span className="sidebar-icon">{item.icon}</span>
          <span className="sidebar-label">{item.label}</span>
        </div>
      </Link>
    );
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-section">
        {mainNav.map(renderItem)}
      </div>

      <div className="sidebar-divider" />

      {!collapsed && <div className="sidebar-section-title">AI 工作台</div>}
      <div className="sidebar-section">
        {studioNav.map(renderItem)}
      </div>

      <div className="sidebar-divider" />

      {!collapsed && <div className="sidebar-section-title">我的</div>}
      <div className="sidebar-section">
        {userNav.map(renderItem)}
      </div>

      <div className="sidebar-divider" />

      {!collapsed && (
        <div style={{ padding: '12px 20px' }}>
          <div className="card-brand" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>👑</div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, marginBottom: '4px' }}>
              升級 Pro 會員
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              每月 1,500 點數
            </div>
            <Link href="/profile/membership">
              <button className="btn btn-primary btn-sm w-full">了解更多</button>
            </Link>
          </div>
        </div>
      )}
    </aside>
  );
}
