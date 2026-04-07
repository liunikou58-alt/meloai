'use client';
import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import MobileNav from '../components/layout/MobileNav';
import WorkGrid, { MOCK_WORKS } from '../components/works/WorkGrid';

export default function ExplorePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', label: '全部', icon: '🌐' },
    { key: 'music', label: '音樂', icon: '🎵' },
    { key: 'video', label: '影片', icon: '🎬' },
    { key: 'pop', label: '流行', icon: '🎤' },
    { key: 'rock', label: '搖滾', icon: '🎸' },
    { key: 'electronic', label: '電子', icon: '🎧' },
    { key: 'jazz', label: '爵士', icon: '🎷' },
    { key: 'classical', label: '古典', icon: '🎹' },
    { key: 'lofi', label: 'Lo-fi', icon: '🌙' },
    { key: 'ambient', label: '氛圍', icon: '🌊' },
    { key: 'hiphop', label: '嘻哈', icon: '🔥' },
  ];

  const filterWorks = () => {
    if (activeCategory === 'all') return MOCK_WORKS;
    if (activeCategory === 'music') return MOCK_WORKS.filter(w => w.type === 'music');
    if (activeCategory === 'video') return MOCK_WORKS.filter(w => w.type === 'video');
    return MOCK_WORKS;
  };

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">🔥 探索</h1>
          <p className="page-subtitle">發現社群中最精彩的 AI 創作</p>
        </div>

        {/* Category Chips */}
        <div className="chip-group animate-fade-in stagger-1">
          {categories.map(cat => (
            <span
              key={cat.key}
              className={`chip ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.icon} {cat.label}
            </span>
          ))}
        </div>

        {/* Search Stats */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            {filterWorks().length} 個作品
          </span>
          <select style={{ padding: '6px 12px', fontSize: '0.8125rem', borderRadius: 'var(--radius-full)', minWidth: '140px' }}>
            <option>最新上傳</option>
            <option>最高評分</option>
            <option>最多觀看</option>
            <option>最多討論</option>
          </select>
        </div>

        <WorkGrid works={filterWorks()} />
      </main>

      <MobileNav />
    </div>
  );
}
