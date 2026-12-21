import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Breadcrumbs({ current, parent }: { current: string; parent?: { href: string; label: string } }) {
  return (
    <nav aria-label="Breadcrumb" className="jgi-breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {parent && <li><ChevronRight size={14} aria-hidden="true" /><Link href={parent.href}>{parent.label}</Link></li>}
        <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{current}</span></li>
      </ol>
    </nav>
  );
}

export function PublicPageHeader({
  title,
  shortTitle = title,
  eyebrow,
  description,
  actions,
  id,
  parent,
  imageSrc,
  imageAlt = '',
  imagePosition = 'center 35%',
  heroStat,
  variant = 'cinematic',
  aside,
}: {
  title: string;
  shortTitle?: string;
  eyebrow?: string;
  description?: ReactNode;
  actions?: ReactNode;
  id?: string;
  parent?: { href: string; label: string };
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  heroStat?: { value: string; label: string };
  variant?: 'cinematic' | 'split' | 'minimal' | 'stat';
  aside?: ReactNode;
}) {
  const showFullBleedBg = Boolean(imageSrc) && (variant === 'cinematic' || variant === 'stat');
  const variantClass =
    variant === 'minimal'
      ? 'jgi-inner-header--minimal'
      : variant === 'split'
        ? 'jgi-inner-header--split'
        : '';

  return (
    <header className={`jgi-inner-header ${variantClass}`} id={id}>
      {showFullBleedBg && imageSrc && (
        <div className="jgi-inner-header-media" aria-hidden="true">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 72vw"
            style={{ objectPosition: imagePosition }}
          />
        </div>
      )}

      <div className="jgi-wrap relative">
        <Breadcrumbs current={shortTitle} parent={parent} />

        {variant === 'split' ? (
          <div className="mt-3 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {eyebrow && <p className="jgi-eyebrow-bar !mt-0">{eyebrow}</p>}
              <h1 className="jgi-page-title mt-2">
                {title}
                <span className="jgi-dot" aria-hidden="true">.</span>
              </h1>
              {description && (
                <p className="mt-3 max-w-xl text-base leading-relaxed text-jain-bone/85">
                  {description}
                </p>
              )}
              {actions && <div className="jgi-page-actions">{actions}</div>}
            </div>
            <div className="lg:col-span-5">
              {aside ? (
                aside
              ) : imageSrc ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-jain-powder/20 bg-jain-secondary">
                  <Image
                    src={imageSrc}
                    alt={imageAlt || title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    style={{ objectPosition: imagePosition }}
                  />
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="jgi-inner-heading">
            <div>
              {eyebrow && <p className="jgi-eyebrow-bar !mt-0">{eyebrow}</p>}
              {heroStat ? (
                <div className="mt-3">
                  <div className="jgi-display text-7xl text-white sm:text-8xl">
                    {heroStat.value}
                    <span className="block text-4xl text-white sm:text-5xl lg:text-6xl">
                      {heroStat.label}
                    </span>
                  </div>
                  <h1 className="sr-only">{title}</h1>
                </div>
              ) : (
                <h1 className="jgi-page-title mt-2">
                  {title}
                  <span className="jgi-dot" aria-hidden="true">.</span>
                </h1>
              )}
              {description && <p>{description}</p>}
              {actions && <div className="jgi-page-actions">{actions}</div>}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </div>
        )}
      </div>
    </header>
  );
}
