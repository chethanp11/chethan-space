'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { navItems } from '@/lib/site';

export function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details ref={menu} className="md:hidden"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          close();
          menu.current?.querySelector('summary')?.focus();
        }
      }}>
      <summary className="menu-toggle">
        Menu
        <svg aria-hidden="true" width="21" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 6h19M1 12h19" /></svg>
      </summary>
      <nav aria-label="Mobile" className="mobile-menu">
        {navItems.map(item => <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>)}
      </nav>
    </details>
  );
}
