'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'خانه'],
  ['/products', 'فروشگاه'],
  ['/about', 'درباره ما'],
  ['/club', 'باشگاه مشتریان'],
  ['/contact', 'تماس با ما']
];

export default function Header() {
  const path = usePathname();

  return (
    <header className="site-header">
      <div className="nav wrap">

        <Link className="brand" href="/">
          <span className="brand-mark">V</span>
          <span>
            206VEX
            <small>لوازم اسپرت پژو ۲۰۶ و ۲۰۷</small>
          </span>
        </Link>

        <nav aria-label="منوی اصلی">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/products">
          مشاهده محصولات <span>←</span>
        </Link>

      </div>
    </header>
  );
}