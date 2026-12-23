import Link from 'next/link';
import Image from 'next/image';
import { siteConfig, navItems } from '@/lib/site';
import { MobileNav } from './mobile-nav';

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between">
        <Link href="/#top" className="brand">
          <Image src="/icon.svg" alt="" width={38} height={38} unoptimized />
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map(item => <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>)}
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
