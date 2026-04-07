'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileNav() {
  const pathname = usePathname();

  const items = [
    { icon: '🏠', label: '首頁', href: '/' },
    { icon: '🔥', label: '探索', href: '/explore' },
    { icon: '✨', label: '創作', href: '/studio/music' },
    { icon: '🏆', label: '排行', href: '/charts' },
    { icon: '👤', label: '我的', href: '/profile' },
  ];

  return (
    <nav className="mobile-nav">
      <div className="mobile-nav-inner">
        {items.map(item => (
          <Link href={item.href} key={item.href}>
            <div className={`mobile-nav-item ${pathname === item.href ? 'active' : ''}`}>
              <span className="mobile-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </nav>
  );
}
