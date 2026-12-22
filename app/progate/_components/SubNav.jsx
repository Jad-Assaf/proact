'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { subnav } from '../_lib/content';
import { Logo } from './ui';

export default function SubNav() {
  const pathname = usePathname() || '';
  const isActive = (href) => (href === '/progate' ? pathname === '/progate' : pathname.startsWith(href));

  return (
    <div className="pg-subnav">
      <div className="pg-container pg-subnav__inner">
        <Link href="/progate" className="pg-subnav__brand" aria-label="ProGate home">
          <Logo />
          <span className="pg-subnav__desc">F&amp;B Advisory, Development &amp; Management</span>
        </Link>
        <nav aria-label="ProGate" className="pg-subnav__nav">
          {subnav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`pg-subnav__link ${isActive(item.href) ? 'is-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
