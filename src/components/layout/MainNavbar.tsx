'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { navigation, utilityLinks } from './navigation';

interface MainNavbarProps {
  onApplyClick: () => void;
  brochureUrl: string;
}

const searchEntries = [
  ...navigation.flatMap(({ groups }) =>
    groups.flatMap(({ links }) => [...links]),
  ),
  ...utilityLinks,
  ['Statutory Committees', '/committees'],
  ['Document Register', '/mandatory-disclosure#document-vault'],
];

export function MainNavbar({ onApplyClick, brochureUrl }: MainNavbarProps) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState<number | null>(null);

  function close() {
    setActive(null);
    setMobile(false);
    setSearch(false);
    setPinned(false);
  }

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        close();
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || (active === null && !mobile && !search))
        return;
      event.preventDefault();
      setDismissed(active);
      close();
      opener.current?.focus();
    }
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onEscape);
    };
  }, [active, mobile, search]);

  useEffect(() => {
    if (search) searchInput.current?.focus();
  }, [search]);

  const term = query.trim().toLowerCase();
  const results = term
    ? searchEntries.filter(([label]) => label.toLowerCase().includes(term))
    : [];

  return (
    <header
      ref={header}
      className="jgi-header"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close();
      }}
      onPointerLeave={() => {
        setDismissed(null);
        if (
          !pinned &&
          !mobile &&
          !header.current?.querySelector('.jgi-menu-panel:focus-within')
        )
          setActive(null);
      }}
    >
      <div className="jgi-wrap jgi-nav-row">
        <Link
          href="/"
          className="jgi-brand"
          aria-label="JAIN College, Hubli home"
          onClick={close}
        >
          <Image
            src="/images/brand/favicon.png"
            width={56}
            height={56}
            alt=""
            priority
          />
          <span>
            <strong>JAIN COLLEGE, HUBLI</strong>
            <small>Centre for Management Studies</small>
          </span>
        </Link>
        <nav className="jgi-desktop-nav" aria-label="Primary navigation">
          {navigation.map((item, index) => (
            <div key={item.name} className="jgi-nav-item">
              <button
                type="button"
                aria-expanded={active === index && !mobile}
                aria-controls="institutional-mega-menu"
                data-current={pathname === item.href || active === index}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType !== 'mouse' ||
                    search ||
                    dismissed === index
                  )
                    return;
                  setDismissed(null);
                  if (active !== index) setPinned(false);
                  opener.current = event.currentTarget;
                  setActive(index);
                }}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setSearch(false);
                  setMobile(false);
                  const next = active !== index || !pinned;
                  setPinned(next);
                  setActive(next ? index : null);
                }}
              >
                {item.name}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {active === index && !mobile && (
                <div className="jgi-menu-panel" id="institutional-mega-menu">
                  <div className="jgi-wrap jgi-menu-grid">
                    <div className="jgi-menu-intro">
                      <h2>{item.title}</h2>
                      <p>{item.description}</p>
                      <Link href={item.href} onClick={close}>
                        {item.name} Overview{' '}
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </div>
                    {item.groups.map((group) => (
                      <div key={group.name}>
                        <h3>{group.name}</h3>
                        {group.links.map(([label, href]) => (
                          <Link
                            className="jgi-menu-link"
                            key={label}
                            href={href}
                            onClick={close}
                          >
                            {label}
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ))}
                    <div className="jgi-menu-cta">
                      <button
                        type="button"
                        onClick={() => {
                          close();
                          onApplyClick();
                        }}
                      >
                        Apply for BBA{' '}
                        <ArrowRight size={18} aria-hidden="true" />
                      </button>
                      <a href={brochureUrl}>
                        <Download size={19} aria-hidden="true" /> BBA Brochure
                        (PDF)
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="jgi-nav-actions">
          <button
            type="button"
            className="jgi-icon-button"
            aria-label="Search"
            aria-expanded={search}
            aria-controls="site-search"
            onClick={(event) => {
              opener.current = event.currentTarget;
              close();
              setSearch(!search);
            }}
          >
            {search ? <X aria-hidden="true" /> : <Search aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="jgi-button jgi-desktop-apply"
            onClick={() => {
              close();
              onApplyClick();
            }}
          >
            Apply Now
          </button>
          <button
            type="button"
            className="jgi-icon-button jgi-mobile-toggle"
            aria-label={mobile ? 'Close menu' : 'Menu'}
            aria-expanded={mobile}
            aria-controls="mobile-navigation"
            onClick={(event) => {
              opener.current = event.currentTarget;
              close();
              setMobile(!mobile);
            }}
          >
            {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav
          className="jgi-mobile-nav jgi-wrap"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item, index) => (
            <div key={item.name}>
              <button
                type="button"
                aria-expanded={index === active}
                aria-controls={`mobile-group-${index}`}
                onClick={() => setActive(index === active ? null : index)}
              >
                {item.name}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div id={`mobile-group-${index}`} hidden={index !== active}>
                {item.groups.map(({ name, links }) => (
                  <div className="jgi-mobile-link-group" key={name}>
                    <p>{name}</p>
                    {links.map(([label, href]) => <Link key={label} href={href} onClick={close}>{label}</Link>)}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            className="jgi-button"
            onClick={() => {
              close();
              onApplyClick();
            }}
          >
            Apply Now
          </button>
        </nav>
      )}
      {search && (
        <section
          className="jgi-search jgi-wrap"
          id="site-search"
          aria-label="Site search"
        >
          <label htmlFor="site-search-input">Search college pages</label>
          <input
            ref={searchInput}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try curriculum or admissions"
          />
          {term && (
            <p role="status">
              {results.length
                ? `${results.length} results`
                : 'No matching pages. Try a different search.'}
            </p>
          )}
          {results.length > 0 && (
            <ul>
              {results.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} onClick={close}>
                    {label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </header>
  );
}
