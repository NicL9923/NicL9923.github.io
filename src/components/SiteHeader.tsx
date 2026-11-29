import { useEffect, useState } from 'react';
import { Command } from 'lucide-react';
import { navSections } from '../lib/navigation';
import { cn } from '../lib/utils';
import LightDarkModeToggle from './controls/LightDarkModeToggle';
import MobileNavigation from './controls/MobileNavigation';

interface SiteHeaderProps {
  onOpenCommandPalette: () => void;
}

const SiteHeader = ({ onOpenCommandPalette }: SiteHeaderProps) => {
  const [activeHref, setActiveHref] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navSections.map(({ href }) => href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return undefined;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveHref(bestId ? `#${bestId}` : '');
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200',
        scrolled
          ? 'border-b border-arc-cyan/15 bg-background/85 shadow-xs backdrop-blur-md'
          : 'border-b border-arc-cyan/10 bg-background/80 backdrop-blur-md sm:border-b-transparent sm:bg-transparent sm:backdrop-blur-none'
      )}
    >
      <div className="h-0.5 w-full rainbow-border" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="-m-2 rounded-md p-2 font-mono text-sm font-bold tracking-[0.16em] text-foreground transition-colors hover:text-arc-cyan"
        >
          NL<span className="text-arc-cyan">.</span>
          <span className="sr-only"> Nicolas Layne, back to top</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="ml-auto hidden items-center gap-1 sm:flex"
        >
          {navSections.map(({ href, label }) => {
            const isActive = activeHref === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-arc-cyan transition-opacity duration-200',
                    isActive ? 'opacity-100' : 'opacity-0'
                  )}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command menu (Command K)"
          className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 font-mono text-xs text-muted-foreground shadow-xs transition-colors hover:border-arc-cyan/40 hover:text-foreground sm:inline-flex"
        >
          <Command aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
          <span>K</span>
        </button>

        <MobileNavigation />
        <LightDarkModeToggle />
      </div>
    </header>
  );
};

export default SiteHeader;
