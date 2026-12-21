'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { projects } from '@/data/projects';
import { siteConfig } from '@/data/site';
import { useTheme } from './ThemeProvider';

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  keywords: string;
  action: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        label: 'Home — Headquarters',
        subtitle: 'Overview, flagship work & capabilities',
        group: 'Navigation',
        keywords: 'home index headquarters start',
        action: () => navigate('/'),
      },
      {
        id: 'nav-work',
        label: 'Work — Project Directory',
        subtitle: `Browse all ${projects.length} projects with filters`,
        group: 'Navigation',
        keywords: 'work projects portfolio case studies',
        action: () => navigate('/work'),
      },
      {
        id: 'nav-about',
        label: 'About — Philosophy & Craft',
        subtitle: 'Engineering approach, stack & journey',
        group: 'Navigation',
        keywords: 'about bio background stack experience',
        action: () => navigate('/about'),
      },
      {
        id: 'nav-resume',
        label: 'Resume — Interactive CV',
        subtitle: 'Print-ready resume & Save as PDF',
        group: 'Navigation',
        keywords: 'resume cv pdf experience education',
        action: () => navigate('/resume'),
      },
      {
        id: 'nav-contact',
        label: 'Contact — Start a Project',
        subtitle: 'Project inquiry, email & socials',
        group: 'Navigation',
        keywords: 'contact hire email inquiry collaborate',
        action: () => navigate('/contact'),
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      label: `${project.index} · ${project.title}`,
      subtitle: `${project.category} — ${project.subtitle}`,
      group: 'Projects',
      keywords: `${project.title} ${project.category} ${project.techStack.join(' ')} ${project.subtitle}`.toLowerCase(),
      action: () => navigate(`/work/${project.slug}`),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        label: theme === 'dark' ? 'Switch to Editorial Paper (Light)' : 'Switch to Obsidian & Bone (Dark)',
        subtitle: 'Toggle site color theme',
        group: 'Actions',
        keywords: 'theme dark light mode color paper obsidian',
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: 'act-copy-email',
        label: `Copy Email (${siteConfig.email})`,
        subtitle: 'Copy direct contact email to clipboard',
        group: 'Actions',
        keywords: 'copy email mailto contact address',
        action: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            setCopiedNotice(true);
            setTimeout(() => {
              setCopiedNotice(false);
              setOpen(false);
            }, 900);
          } catch {
            window.location.href = `mailto:${siteConfig.email}`;
          }
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        subtitle: 'github.com/darrkkn1ght',
        group: 'Actions',
        keywords: 'github code repositories open source',
        action: () => {
          window.open(siteConfig.socials.github, '_blank', 'noopener,noreferrer');
          setOpen(false);
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      <div
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
        onKeyDown={handleListKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--ink-muted)] shrink-0">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, technologies, or actions..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
          />
          <kbd className="font-mono-tech rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {copiedNotice ? (
            <div className="py-10 text-center text-sm font-medium text-[var(--emerald)]">
              Email copied to clipboard ({siteConfig.email})
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
              No results for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[var(--ink)]">
                          {item.label}
                        </div>
                        <div className="truncate text-xs text-[var(--ink-muted)]">
                          {item.subtitle}
                        </div>
                      </div>
                      <span className="font-mono-tech shrink-0 text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                        {item.group}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[11px] text-[var(--ink-subtle)] font-mono-tech">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
