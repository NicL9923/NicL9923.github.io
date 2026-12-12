import { useEffect, useRef, type MouseEvent } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { navSections } from '../../lib/navigation';

const closeMenu = (event: MouseEvent<HTMLAnchorElement>) => {
  event.currentTarget.closest('details')?.removeAttribute('open');
};

const MobileNavigation = () => {
  const menuRef = useRef<HTMLDetailsElement>(null);

  // <details> has no light dismiss. Close on Escape and on any press outside
  // the menu, which also covers a touch that starts a scroll.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (
        menu?.open &&
        event.target instanceof Node &&
        !menu.contains(event.target)
      ) {
        menu.open = false;
      }
    };
    const wideScreen = window.matchMedia('(min-width: 40rem)');
    const dismiss = () => {
      if (menuRef.current) menuRef.current.open = false;
    };
    const onFocus = (event: FocusEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      )
        dismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const menu = menuRef.current;
      if (event.key !== 'Escape' || !menu?.open) return;
      const focusWasInside = menu.contains(document.activeElement);
      menu.open = false;
      if (focusWasInside) menu.querySelector('summary')?.focus();
    };

    wideScreen.addEventListener('change', dismiss);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      wideScreen.removeEventListener('change', dismiss);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <details
      ref={menuRef}
      className="group relative ml-auto sm:hidden max-[20rem]:static"
    >
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-md border bg-background/80 px-3 text-sm font-medium shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden="true" className="hidden size-5 max-[20rem]:block" />
        <span className="max-[20rem]:sr-only">Sections</span>
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 text-arc-cyan max-[20rem]:hidden transition-transform duration-150 group-open:rotate-180"
          strokeWidth={2.2}
        />
      </summary>
      <nav
        aria-label="Mobile navigation"
        className="mobile-menu-panel absolute top-[calc(100%+0.5rem)] right-0 z-50 grid min-w-44 max-[20rem]:inset-x-2 max-[20rem]:min-w-0 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-lg border border-arc-cyan/20 bg-background/95 p-1 shadow-xl backdrop-blur-md"
      >
        {navSections.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={closeMenu}
            className="flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
};

export default MobileNavigation;
