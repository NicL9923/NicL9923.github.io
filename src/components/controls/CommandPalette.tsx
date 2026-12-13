import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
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
  X,
  type LucideIcon,
} from 'lucide-react';
import { copyToClipboard } from '../../lib/clipboard';
import { navSections } from '../../lib/navigation';
import { projectCommands } from '../../lib/projects';
import { SITE } from '../../lib/site';
import { setThemePreference, toggleTheme } from '../../lib/theme';
import { cn } from '../../lib/utils';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (hash: string) => void;
}

interface Command {
  id: string;
  group: 'Navigate' | 'Projects' | 'Actions' | 'Links';
  label: string;
  hint?: string;
  keywords: string;
  icon: LucideIcon;
  run: () => void;
}

interface SessionProps {
  onDismiss: () => void;
  onNavigate: (hash: string) => void;
  onCopy: () => void;
}

const commandsFor = ({ onNavigate, onCopy }: SessionProps): Command[] => [
  {
    id: 'nav-top',
    group: 'Navigate',
    label: 'Back to top',
    hint: 'Home',
    keywords: 'top home hero nicolas',
    icon: ArrowUp,
    run: () => onNavigate('#top'),
  },
  ...navSections.map(({ href, label }) => ({
    id: `nav-${href.slice(1)}`,
    group: 'Navigate' as const,
    label: `Jump to ${label}`,
    hint: href,
    keywords: 'section jump navigate',
    icon: Compass,
    run: () => onNavigate(href),
  })),
  ...projectCommands.map(({ id, name, hash, keywords }) => ({
    id: `project-${id}`,
    group: 'Projects' as const,
    label: name,
    keywords: `work ${keywords}`,
    icon: Code2,
    run: () => onNavigate(hash),
  })),
  {
    id: 'action-copy-email',
    group: 'Actions',
    label: `Copy email (${SITE.email})`,
    hint: 'Clipboard',
    keywords: 'contact address mail',
    icon: Copy,
    run: onCopy,
  },
  {
    id: 'action-mailto',
    group: 'Actions',
    label: 'Open in default mail app',
    hint: 'mailto:',
    keywords: 'email compose message send',
    icon: Mail,
    run: () => {
      window.location.href = `mailto:${SITE.email}`;
    },
  },
  {
    id: 'action-theme-toggle',
    group: 'Actions',
    label: 'Toggle light / dark theme',
    hint: 'Theme',
    keywords: 'mode appearance',
    icon: Moon,
    run: () => toggleTheme(),
  },
  {
    id: 'action-theme-light',
    group: 'Actions',
    label: 'Use light theme',
    keywords: 'mode bright',
    icon: Sun,
    run: () => setThemePreference('light'),
  },
  {
    id: 'action-theme-dark',
    group: 'Actions',
    label: 'Use dark theme',
    keywords: 'mode night',
    icon: Moon,
    run: () => setThemePreference('dark'),
  },
  {
    id: 'action-theme-system',
    group: 'Actions',
    label: 'Match system theme',
    hint: 'Auto',
    keywords: 'os preference',
    icon: Monitor,
    run: () => setThemePreference('system'),
  },
  ...[
    {
      id: 'github',
      label: 'GitHub profile',
      url: SITE.githubUrl,
      keywords: 'code open source',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn profile',
      url: SITE.linkedinUrl,
      keywords: 'career work',
    },
    {
      id: 'source',
      label: 'View portfolio source code',
      url: SITE.repoUrl,
      keywords: 'repo colophon github',
    },
  ].map(({ id, label, url, keywords }) => ({
    id: `link-${id}`,
    group: 'Links' as const,
    label,
    keywords,
    icon: ArrowUpRight,
    run: () => {
      window.open(url, '_blank', 'noopener,noreferrer');
    },
  })),
];

const PaletteSession = (props: SessionProps) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listboxId = useId();
  const term = query.trim().toLowerCase();
  const filtered = commandsFor(props).filter(
    ({ label, keywords, group, hint }) =>
      [label, keywords, group, hint].some((value) =>
        value?.toLowerCase().includes(term)
      )
  );
  const active = filtered[activeIndex];
  const activeId = active ? `cmd-${active.id}` : undefined;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    // Fallback for browsers without light dismiss. The inner wrapper covers the panel.
    const dismissBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', dismissBackdrop);
    }
    return () => {
      dialog.removeEventListener('click', dismissBackdrop);
      dialog.close();
    };
  }, []);

  useLayoutEffect(() => {
    if (activeId)
      document.getElementById(activeId)?.scrollIntoView({
        block: 'nearest',
        behavior: 'instant',
      });
  }, [activeId]);

  const execute = (command: Command) => {
    // Release modal focus before a fragment jump or clipboard fallback.
    dialogRef.current?.close();
    props.onDismiss();
    command.run();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement | HTMLButtonElement>
  ) => {
    if (event.nativeEvent.isComposing) return;
    // Search fields consume Escape, and native Tab can leave for browser chrome.
    if (event.key === 'Escape') {
      event.preventDefault();
      props.onDismiss();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      (event.target === inputRef.current
        ? closeRef
        : inputRef
      ).current?.focus();
    } else if (event.target === inputRef.current && active) {
      switch (event.key) {
        case 'ArrowDown':
          setActiveIndex((activeIndex + 1) % filtered.length);
          break;
        case 'ArrowUp':
          setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
          break;
        case 'Home':
          setActiveIndex(0);
          break;
        case 'End':
          setActiveIndex(filtered.length - 1);
          break;
        case 'Enter':
          if (!event.repeat) execute(active);
          break;
        default:
          return;
      }
      event.preventDefault();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quick command menu"
      closedby="any"
      onClose={(event) => {
        if (!event.currentTarget.open) props.onDismiss();
      }}
      className="palette-panel mx-auto mt-[14dvh] max-h-[82dvh] w-[calc(100%-1rem)] max-w-lg min-[20rem]:w-[calc(100%-2rem)] overscroll-contain rounded-xl border border-arc-cyan/25 bg-background p-0 text-foreground shadow-2xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-black/45 backdrop:backdrop-blur-xs dark:backdrop:bg-black/65"
    >
      <div className="flex max-h-[80dvh] flex-col">
        <div className="flex items-center gap-2 border-b border-border px-2 py-2 min-[20rem]:gap-3 min-[20rem]:px-4 min-[20rem]:py-3">
          <Search
            aria-hidden="true"
            className="hidden size-4 shrink-0 text-arc-cyan min-[20rem]:block"
            strokeWidth={1.9}
          />
          <input
            ref={inputRef}
            onKeyDown={handleKeyDown}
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
            aria-expanded={!!active}
            aria-controls={active ? listboxId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search sections, projects, actions, and links"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search..."
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            ref={closeRef}
            onKeyDown={handleKeyDown}
            type="button"
            onClick={props.onDismiss}
            className="min-h-7 shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <X aria-hidden="true" className="size-4 min-[20rem]:hidden" />
            <span className="sr-only min-[20rem]:not-sr-only">Close</span>
          </button>
        </div>

        {active && (
          <div
            id={listboxId}
            role="listbox"
            aria-label="Available commands"
            className="max-h-80 overflow-y-auto overscroll-contain p-2"
          >
            {filtered.map((item, index) => {
              const isActive = index === activeIndex;
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {item.group !== filtered[index - 1]?.group && (
                    <p
                      aria-hidden="true"
                      className="px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                    >
                      {item.group}
                    </p>
                  )}
                  <button
                    id={`cmd-${item.id}`}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={isActive}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={() => execute(item)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                      isActive
                        ? 'bg-arc-cyan/12 text-foreground'
                        : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        aria-hidden="true"
                        className={cn(
                          'hidden size-4 shrink-0 min-[20rem]:block',
                          isActive && 'text-arc-cyan'
                        )}
                      />
                      <span className="font-medium wrap-anywhere">
                        {item.label}
                      </span>
                    </span>
                    {item.hint && (
                      <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
        <p
          role="status"
          className="overflow-y-auto text-center text-sm wrap-anywhere text-muted-foreground [&:not(:empty)]:px-3 [&:not(:empty)]:py-8"
        >
          {!active && <>No matching commands for &ldquo;{query}&rdquo;.</>}
        </p>
        <div className="hidden border-t border-border bg-secondary/40 px-4 py-2 font-mono text-xs text-muted-foreground min-[20rem]:block">
          ↑↓ navigate · ↵ select · esc close
        </div>
      </div>
    </dialog>
  );
};

const CommandPalette = ({
  open,
  onOpenChange,
  onNavigate,
}: CommandPaletteProps) => {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(
    null
  );
  const copyRequest = useRef(0);
  const enterStartedInMenu = useRef(false);

  useEffect(() => {
    const shortcut = (event: globalThis.KeyboardEvent) => {
      // Focus can return to the trigger before the user releases Enter.
      if (event.key === 'Enter') {
        if (!event.repeat) enterStartedInMenu.current = open;
        else if (enterStartedInMenu.current || open) event.preventDefault();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!event.repeat) onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', shortcut, true);
    return () => document.removeEventListener('keydown', shortcut, true);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (copyStatus !== 'copied') return undefined;
    const timer = window.setTimeout(() => setCopyStatus(null), 2600);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const copy = async () => {
    const request = ++copyRequest.current;
    setCopyStatus(null);
    const ok = await copyToClipboard(SITE.email);
    if (request === copyRequest.current)
      setCopyStatus(ok ? 'copied' : 'failed');
  };

  return (
    <>
      {open && (
        <PaletteSession
          onDismiss={() => onOpenChange(false)}
          onNavigate={onNavigate}
          onCopy={() => void copy()}
        />
      )}
      <div
        role="status"
        className="fixed right-4 bottom-4 z-40 max-w-[calc(100%-2rem)] sm:right-6 sm:bottom-6"
      >
        {copyStatus && (
          <div className="flex items-center gap-2 rounded-lg border border-arc-cyan/30 bg-background px-3.5 py-2 text-sm font-medium wrap-anywhere text-foreground shadow-lg">
            {copyStatus === 'copied' ? (
              <>
                <Check
                  aria-hidden="true"
                  className="size-4 shrink-0 text-arc-green"
                />
                Copied {SITE.email} to clipboard
              </>
            ) : (
              <>
                <span>
                  Could not copy. Select{' '}
                  <span className="select-all">{SITE.email}</span> or{' '}
                  <a className="underline" href={`mailto:${SITE.email}`}>
                    open your mail app
                  </a>
                  .
                </span>
                <button
                  type="button"
                  aria-label="Dismiss copy error"
                  className="p-2"
                  onClick={() => setCopyStatus(null)}
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default CommandPalette;
