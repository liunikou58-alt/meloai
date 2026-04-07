'use client';
import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import MobileNav from '../components/layout/MobileNav';

const MOCK_CHARTS = [
  { id: '1', rank: 1, title: '午夜城市漫步 — Lo-fi Chill Beat', author: '音樂旅人', stars: 4.9, views: '5.2萬', ratingCount: 1234, gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
  { id: '2', rank: 2, title: '賽博龐克 2099 — AI 概念短片', author: '未來視覺', stars: 4.8, views: '4.8萬', ratingCount: 1098, gradient: 'linear-gradient(135deg, #f093fb, #f5576c)' },
  { id: '3', rank: 3, title: '繁星之下 — Ambient Space Music', author: '星際旅者', stars: 4.9, views: '3.6萬', ratingCount: 890, gradient: 'linear-gradient(135deg, #1a2980, #26d0ce)' },
  { id: '4', rank: 4, title: '雨後的咖啡廳 — Jazz Instrumental', author: 'CoffeeBeats', stars: 4.7, views: '2.9萬', ratingCount: 756, gradient: 'linear-gradient(135deg, #c79081, #dfa579)' },
  { id: '5', rank: 5, title: '東京夜雨 — Synthwave Remix', author: 'NeonWave', stars: 4.7, views: '2.4萬', ratingCount: 654, gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
  { id: '6', rank: 6, title: '春天的河岸 — 純鋼琴演奏', author: '琴鍵詩人', stars: 4.6, views: '1.8萬', ratingCount: 543, gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
  { id: '7', rank: 7, title: '海底世界探索 — AI 紀錄片', author: '深海夢境', stars: 4.5, views: '1.5萬', ratingCount: 432, gradient: 'linear-gradient(135deg, #0ba360, #3cba92)' },
  { id: '8', rank: 8, title: '台北 101 煙火 — AI 重現', author: '城市光影', stars: 4.4, views: '1.2萬', ratingCount: 321, gradient: 'linear-gradient(135deg, #ff9a9e, #fecfef)' },
  { id: '9', rank: 9, title: '晨光稀語 — Acoustic Ballad', author: '木吉他手', stars: 4.3, views: '9,800', ratingCount: 287, gradient: 'linear-gradient(135deg, #ffecd2, #fcb69f)' },
  { id: '10', rank: 10, title: '星際漫遊 — Cinematic Score', author: 'OrbitSound', stars: 4.3, views: '8,100', ratingCount: 245, gradient: 'linear-gradient(135deg, #6a11cb, #2575fc)' },
];

export default function ChartsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('weekly');

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">🏆 排行榜</h1>
          <p className="page-subtitle">探索最受歡迎的 AI 創作作品</p>
        </div>

        <div className="tabs">
          {[
            { key: 'daily', label: '日榜' },
            { key: 'weekly', label: '週榜' },
            { key: 'monthly', label: '月榜' },
            { key: 'alltime', label: '總榜' },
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

        <div className="card animate-slide-up" style={{ padding: 0, overflow: 'hidden' }}>
          {MOCK_CHARTS.map((item, i) => (
            <div key={item.id} className="chart-item" style={{ borderBottom: i < MOCK_CHARTS.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <div className={`chart-rank ${item.rank <= 3 ? `top-${item.rank}` : ''}`}>
                {item.rank <= 3 ? ['🥇', '🥈', '🥉'][item.rank - 1] : item.rank}
              </div>
              <div className="chart-thumb" style={{ background: item.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.25rem' }}>
                {item.rank <= 3 ? '👑' : '🎵'}
              </div>
              <div className="chart-info">
                <div className="chart-title">{item.title}</div>
                <div className="chart-author">{item.author}</div>
              </div>
              <div className="chart-stats">
                <div className="chart-stars">⭐ {item.stars}</div>
                <div className="chart-views">{item.views} 觀看</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
