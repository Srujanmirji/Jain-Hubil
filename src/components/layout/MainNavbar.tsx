'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';

export const PRIMARY_NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'BBA Programme', href: '/bba' },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Placements', href: '/placements' },
  { label: 'Campus Life', href: '/campus-life' },
  { label: 'Admissions', href: '/admissions' },
] as const;

export interface MainNavbarProps {
  transparentOnHero?: boolean;
  isMegaMenuOpen: boolean;
  onOpenMenu: () => void;
}

export function MainNavbar({
  transparentOnHero,
  isMegaMenuOpen,
  onOpenMenu,
}: MainNavbarProps) {
  const pathname = usePathname();
  const isHeroRoute = transparentOnHero ?? pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHeroRoute && !isScrolled;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-jain-navy/75 text-white backdrop-blur-md border-b border-white/15'
          : 'bg-white/95 text-jain-navy backdrop-blur-md border-b border-slate-200 shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 focus-visible:rounded-md"
          aria-label="JAIN College, Hubli — Home"
        >
          <span
            className={`flex items-center justify-center rounded-lg px-2 py-1 transition-colors ${
              isTransparent ? 'bg-white/95 shadow-sm' : 'bg-transparent'
            }`}
          >
            <Image
              src="/images/brand/Jain-college-logo.png"
              alt="JAIN College, Hubli"
              width={148}
              height={44}
              priority
              className="h-10 w-auto object-contain"
            />
          </span>
          <div className="hidden flex-col leading-tight sm:flex">
            <span
              className={`font-serif text-sm font-bold tracking-tight whitespace-nowrap ${
                isTransparent ? 'text-white' : 'text-jain-navy'
              }`}
            >
              JAIN College, Hubli
            </span>
            <span
              className={`text-[11px] font-medium whitespace-nowrap ${
                isTransparent ? 'text-blue-100' : 'text-jain-blue'
              }`}
            >
              Exclusive BBA Campus · JGI Group
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href || Boolean(pathname?.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isTransparent
                    ? isActive
                      ? 'bg-white/15 text-jain-cta'
                      : 'text-white/95 hover:bg-white/10 hover:text-jain-cta'
                    : isActive
                      ? 'bg-jain-ice text-jain-royal'
                      : 'text-slate-700 hover:bg-jain-ice hover:text-jain-navy'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-expanded={isMegaMenuOpen}
            aria-controls="mega-menu-overlay"
            aria-label="Open Menu"
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              isTransparent
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                : 'border-jain-navy/20 bg-jain-navy text-white hover:bg-jain-royal'
            }`}
          >
            <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
