'use client';
import { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import MobileNav from '../../components/layout/MobileNav';

export default function MembershipPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const plans = [
    {
      tier: '免費版',
      icon: '🆓',
      price: 0,
      period: '永久免費',
      credits: '每日 5 點（月約 150 點）',
      features: ['每日 5 免費點數', '基礎音樂生成', '基礎影片生成', '上傳作品', '社群互動'],
      featured: false,
      btnText: '目前方案',
      btnClass: 'btn-secondary',
    },
    {
      tier: '基礎會員',
      icon: '⭐',
      price: 299,
      period: '/月',
      credits: '500 點/月',
      features: ['每月 500 點數', '無廣告體驗', '優先生成排隊', '標準畫質影片', '客服支援'],
      featured: false,
      btnText: '升級方案',
      btnClass: 'btn-primary',
    },
    {
      tier: 'Pro 會員',
      icon: '💎',
      price: 699,
      period: '/月',
      credits: '1,500 點/月',
      features: ['每月 1,500 點數', '高畫質影片輸出', '專屬音樂風格', '進階混音功能', '優先客服通道', '創作者徽章'],
      featured: true,
      btnText: '升級 Pro',
      btnClass: 'btn-primary',
    },
    {
      tier: '創作者',
      icon: '👑',
      price: 1499,
      period: '/月',
      credits: '5,000 點/月',
      features: ['每月 5,000 點數', '所有 Pro 功能', 'API 存取權限', '商用授權', '專屬客戶經理', '品牌合作機會', '無限生成歷史'],
      featured: false,
      btnText: '聯繫我們',
      btnClass: 'btn-gold',
    },
  ];

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar collapsed={sidebarCollapsed} />

      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 className="page-title" style={{ fontSize: '2rem' }}>👑 選擇你的方案</h1>
          <p className="page-subtitle" style={{ fontSize: '1rem' }}>解鎖更多 AI 創作能力，讓靈感不受限</p>
        </div>

        <div className="membership-grid animate-slide-up">
          {plans.map(plan => (
            <div key={plan.tier} className={`membership-card ${plan.featured ? 'featured' : ''}`}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{plan.icon}</div>
              <div className="membership-tier">{plan.tier}</div>
              <div className="membership-price">
                {plan.price === 0 ? (
                  '免費'
                ) : (
                  <>
                    <span className="currency">NT$</span>
                    {plan.price}
                  </>
                )}
              </div>
              <div className="membership-period">{plan.period}</div>
              <div style={{
                background: 'var(--brand-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 16px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--brand-light)',
                marginBottom: '20px',
              }}>
                {plan.credits}
              </div>
              <div className="membership-features">
                {plan.features.map((f, i) => (
                  <div key={i} className="membership-feature">
                    <span className="feature-check">✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className={`btn ${plan.btnClass} w-full`}
                disabled={plan.price === 0}
                style={{ opacity: plan.price === 0 ? 0.5 : 1 }}
              >
                {plan.btnText}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: '48px', maxWidth: '700px', margin: '48px auto 0' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, textAlign: 'center', marginBottom: '24px' }}>常見問題</h2>
          {[
            { q: '點數會過期嗎？', a: '免費點數當日有效，會員每月點數在訂閱期間內不過期。' },
            { q: '可以隨時取消嗎？', a: '可以，隨時取消訂閱，剩餘點數可用至期限到期。' },
            { q: '支援哪些付款方式？', a: '支援信用卡、ATM 轉帳、超商繳費（透過綠界 ECPay）。' },
            { q: '升級後點數會立刻到帳嗎？', a: '是的，付款完成後點數立即發放到你的帳戶。' },
          ].map((faq, i) => (
            <div key={i} className="card" style={{ marginBottom: '12px', padding: '20px' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '6px' }}>{faq.q}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>{faq.a}</div>
            </div>
          ))}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
