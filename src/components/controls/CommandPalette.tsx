import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  Mail,
  Monitor,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { copyToClipboard } from '../../lib/clipboard';
import { navSections } from '../../lib/navigation';
import { SITE } from '../../lib/site';
import { setThemePreference, toggleTheme } from '../../lib/theme';
import { cn } from '../../lib/utils';

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Actions' | 'Links';
  label: string;
  hint?: string;
  keywords: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  run: () => void | Promise<void>;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CommandPalette = ({ open, onOpenChange }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const listboxId = useId();
  const titleId = useId();

  const close = useCallback(() => {
    onOpenChange(false);
    setQuery('');
    setActiveIndex(0);
  }, [onOpenChange]);

  const navigateTo = useCallback(
    (hash: string) => {
      close();
      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
        return;
      }
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', hash);
      }
    },
    [close]
  );

  const openExternal = useCallback(
    (url: string) => {
      close();
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [close]
  );

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-top',
        group: 'Navigate',
        label: 'Back to top',
        hint: 'Home',
        keywords: 'top home hero nicolas',
        icon: ArrowUp,
        run: () => navigateTo('#top'),
      },
      ...navSections.map((section) => ({
        id: `nav-${section.href.slice(1)}`,
        group: 'Navigate' as const,
        label: `Jump to ${section.label}`,
        hint: section.href,
        keywords: `${section.label} section jump navigate`,
        icon: Compass,
        run: () => navigateTo(section.href),
      })),
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: `Copy email (${SITE.email})`,
        hint: 'Clipboard',
        keywords: 'copy email contact address mail nicl9923',
        icon: Copy,
        run: async () => {
          const ok = await copyToClipboard(SITE.email);
          setStatusMessage(
            ok ? `Copied ${SITE.email} to clipboard` : 'Could not copy email'
          );
          close();
        },
      },
      {
        id: 'action-mailto',
        group: 'Actions',
        label: 'Open in default mail app',
        hint: 'mailto:',
        keywords: 'email mailto compose message send',
        icon: Mail,
        run: () => {
          close();
          window.location.href = `mailto:${SITE.email}`;
        },
      },
      {
        id: 'action-theme-toggle',
        group: 'Actions',
        label: 'Toggle light / dark theme',
        hint: 'Theme',
        keywords: 'theme dark light mode toggle appearance',
        icon: Moon,
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: 'action-theme-light',
        group: 'Actions',
        label: 'Use light theme',
        keywords: 'light mode bright theme',
        icon: Sun,
        run: () => {
          setThemePreference('light');
          close();
        },
      },
      {
        id: 'action-theme-system',
        group: 'Actions',
        label: 'Match system theme',
        hint: 'Auto',
        keywords: 'system auto os preference theme',
        icon: Monitor,
        run: () => {
          setThemePreference('system');
          close();
        },
      },
      {
        id: 'link-github',
        group: 'Links',
        label: 'GitHub profile',
        hint: 'github.com/NicL9923',
        keywords: 'github code open source profile',
        icon: ArrowUpRight,
        run: () => openExternal(SITE.githubUrl),
      },
      {
        id: 'link-linkedin',
        group: 'Links',
        label: 'LinkedIn profile',
        hint: 'linkedin.com',
        keywords: 'linkedin career work profile',
        icon: ArrowUpRight,
        run: () => openExternal(SITE.linkedinUrl),
      },
      {
        id: 'link-wildbots',
        group: 'Links',
        label: 'WildBots (agent-interface)',
        hint: 'Open source',
        keywords: 'wildbots agent interface ai mcp oss repo',
        icon: ArrowUpRight,
        run: () => openExternal(SITE.wildBotsUrl),
      },
      {
        id: 'link-steadlog',
        group: 'Links',
        label: 'SteadLog',
        hint: 'steadloghome.com',
        keywords: 'steadlog home maintenance app',
        icon: ArrowUpRight,
        run: () => openExternal(SITE.steadLogUrl),
      },
      {
        id: 'link-source',
        group: 'Links',
        label: 'View portfolio source code',
        hint: 'Colophon',
        keywords: 'source repo colophon portfolio github',
        icon: Code2,
        run: () => openExternal(SITE.repoUrl),
      },
    ],
    [close, navigateTo, openExternal]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(term) ||
        item.keywords.toLowerCase().includes(term) ||
        item.group.toLowerCase().includes(term)
    );
  }, [items, query]);

  const safeActiveIndex =
    filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === 'Escape' && open) {
        event.preventDefault();
        close();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        open &&
        dialogRef.current &&
        event.target instanceof Node &&
        !dialogRef.current.contains(event.target)
      ) {
        close();
      }
    };
    document.addEventListener('keydown', onGlobalKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onGlobalKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, onOpenChange, close]);

  // Focus management when opening / closing
  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
    return undefined;
  }, [open]);

  // Auto-clear transient status banner after copying via palette
  useEffect(() => {
    if (!statusMessage) return undefined;
    const timer = window.setTimeout(() => setStatusMessage(''), 2600);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((safeActiveIndex + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((safeActiveIndex - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(filtered.length - 1);
    } else if (event.key === 'Enter' && safeActiveIndex >= 0) {
      event.preventDefault();
      void filtered[safeActiveIndex].run();
    }
  };

  const groups: Array<CommandItem['group']> = ['Navigate', 'Actions', 'Links'];

  return (
    <>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-xs dark:bg-black/65">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="palette-panel w-full max-w-lg overflow-hidden rounded-xl border border-arc-cyan/25 bg-background shadow-2xl"
          >
            <h2 id={titleId} className="sr-only">
              Quick command menu
            </h2>
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search
                aria-hidden="true"
                className="size-4 shrink-0 text-arc-cyan"
                strokeWidth={1.9}
              />
              <input
                ref={inputRef}
                type="search"
                name="command-search"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                data-bwignore="true"
                data-1p-ignore="true"
                data-lpignore="true"
                data-form-type="other"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={
                  safeActiveIndex >= 0
                    ? `cmd-${filtered[safeActiveIndex].id}`
                    : undefined
                }
                aria-label="Search sections, actions, and links"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a section, run an action, or open a link..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                type="button"
                onClick={close}
                className="shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
              >
                ESC
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Available commands"
              className="max-h-80 overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter(
                    (item) => item.group === group
                  );
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {group}
                      </p>
                      {groupItems.map((item) => {
                        const flatIndex = filtered.indexOf(item);
                        const isActive = flatIndex === safeActiveIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            id={`cmd-${item.id}`}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => void item.run()}
                            className={cn(
                              'flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                              isActive
                                ? 'bg-arc-cyan/12 text-foreground'
                                : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <Icon
                                aria-hidden={true}
                                className={cn(
                                  'size-4 shrink-0',
                                  isActive
                                    ? 'text-arc-cyan'
                                    : 'text-muted-foreground'
                                )}
                              />
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            {item.hint ? (
                              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                                {item.hint}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-secondary/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span>⌘K</span>
            </div>
          </div>
        </div>
      ) : null}

      <div
        role="status"
        aria-live="polite"
        className={cn(
          'pointer-events-none fixed right-4 bottom-4 z-40 transition-all duration-200 sm:right-6 sm:bottom-6',
          statusMessage
            ? 'translate-y-0 opacity-100'
            : 'translate-y-2 opacity-0'
        )}
      >
        {statusMessage ? (
          <div className="flex items-center gap-2 rounded-lg border border-arc-cyan/30 bg-background/95 px-3.5 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md">
            <Check
              aria-hidden="true"
              className="size-3.5 text-arc-green"
              strokeWidth={2.4}
            />
            {statusMessage}
          </div>
        ) : null}
      </div>
    </>
  );
};

export default CommandPalette;
