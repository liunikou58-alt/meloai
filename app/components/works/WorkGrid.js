'use client';
import Link from 'next/link';

// Mock data for demo
const MOCK_WORKS = [
  {
    id: '1',
    title: '午夜城市漫步 — Lo-fi Chill Beat',
    type: 'music',
    typeIcon: '🎵',
    thumbnail: null,
    duration: '3:24',
    author: '音樂旅人',
    authorAvatar: null,
    rating: 4.8,
    ratingCount: 234,
    views: '1.2萬',
    timeAgo: '2 小時前',
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  {
    id: '2',
    title: '賽博龐克 2099 — AI 概念短片',
    type: 'video',
    typeIcon: '🎬',
    thumbnail: null,
    duration: '0:32',
    author: '未來視覺',
    authorAvatar: null,
    rating: 4.9,
    ratingCount: 567,
    views: '3.4萬',
    timeAgo: '5 小時前',
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    id: '3',
    title: '春天的河岸 — 純鋼琴演奏',
    type: 'music',
    typeIcon: '🎵',
    thumbnail: null,
    duration: '4:15',
    author: '琴鍵詩人',
    authorAvatar: null,
    rating: 4.6,
    ratingCount: 189,
    views: '8,720',
    timeAgo: '8 小時前',
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    id: '4',
    title: '東京夜雨 — Synthwave Remix',
    type: 'music',
    typeIcon: '🎵',
    thumbnail: null,
    duration: '2:58',
    author: 'NeonWave',
    authorAvatar: null,
    rating: 4.7,
    ratingCount: 312,
    views: '1.8萬',
    timeAgo: '12 小時前',
    gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  },
  {
    id: '5',
    title: '海底世界探索 — AI 生成紀錄片',
    type: 'video',
    typeIcon: '🎬',
    thumbnail: null,
    duration: '1:05',
    author: '深海夢境',
    authorAvatar: null,
    rating: 4.5,
    ratingCount: 156,
    views: '6,230',
    timeAgo: '1 天前',
    gradient: 'linear-gradient(135deg, #0ba360, #3cba92)',
  },
  {
    id: '6',
    title: '繁星之下 — Ambient Space Music',
    type: 'music',
    typeIcon: '🎵',
    thumbnail: null,
    duration: '5:30',
    author: '星際旅者',
    authorAvatar: null,
    rating: 4.9,
    ratingCount: 445,
    views: '2.1萬',
    timeAgo: '1 天前',
    gradient: 'linear-gradient(135deg, #1a2980, #26d0ce)',
  },
  {
    id: '7',
    title: '台北 101 煙火 — AI 重現',
    type: 'video',
    typeIcon: '🎬',
    thumbnail: null,
    duration: '0:45',
    author: '城市光影',
    authorAvatar: null,
    rating: 4.4,
    ratingCount: 98,
    views: '4,560',
    timeAgo: '2 天前',
    gradient: 'linear-gradient(135deg, #ff9a9e, #fecfef)',
  },
  {
    id: '8',
    title: '雨後的咖啡廳 — Jazz Instrumental',
    type: 'music',
    typeIcon: '🎵',
    thumbnail: null,
    duration: '3:45',
    author: 'CoffeeBeats',
    authorAvatar: null,
    rating: 4.7,
    ratingCount: 278,
    views: '1.5萬',
    timeAgo: '2 天前',
    gradient: 'linear-gradient(135deg, #c79081, #dfa579)',
  },
];

function WorkCard({ work, index }) {
  const initials = work.author.charAt(0);
  const stars = '★'.repeat(Math.floor(work.rating)) + (work.rating % 1 >= 0.5 ? '½' : '');

  return (
    <Link href={`/work/${work.id}`}>
      <div className={`work-card animate-fade-in stagger-${(index % 8) + 1}`}>
        <div className="work-card-thumbnail">
          <div style={{
            position: 'absolute',
            inset: 0,
            background: work.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem'
          }}>
            {work.typeIcon}
          </div>
          <div className="work-card-overlay">
            <div className="play-btn-overlay">▶</div>
          </div>
          <span className="work-type-badge">
            {work.typeIcon} {work.type === 'music' ? '音樂' : '影片'}
          </span>
          <span className="work-duration">{work.duration}</span>
        </div>
        <div className="work-card-info">
          <div className="work-card-avatar" style={{
            background: work.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'white'
          }}>
            {initials}
          </div>
          <div className="work-card-meta">
            <div className="work-card-title">{work.title}</div>
            <div className="work-card-author">{work.author}</div>
            <div className="work-card-stats">
              <span className="work-card-rating">⭐ {work.rating}</span>
              <span className="stat-separator">•</span>
              <span>{work.views} 次觀看</span>
              <span className="stat-separator">•</span>
              <span>{work.timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function WorkGrid({ works = MOCK_WORKS, title, showAll }) {
  return (
    <div>
      {title && (
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {showAll && <span className="section-link">查看全部 →</span>}
        </div>
      )}
      <div className="work-grid">
        {works.map((work, i) => (
          <WorkCard key={work.id} work={work} index={i} />
        ))}
      </div>
    </div>
  );
}

export { MOCK_WORKS };
