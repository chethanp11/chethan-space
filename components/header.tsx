'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig, navItems } from '@/lib/site';
import { MobileNav } from './mobile-nav';

export function Header() {
  const isHome = usePathname() === '/';
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between">
        <Link href="/#top" className="brand" aria-label="Chethan Space homepage">
          <Image src="/icon.svg" alt="" width={38} height={38} unoptimized />
          <span>{siteConfig.name}</span>
        </Link>
        {!isHome && <Link href="/" className="home-link">← Home</Link>}
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map(item => <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>)}
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
