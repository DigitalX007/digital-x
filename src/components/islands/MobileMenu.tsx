import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { NavLink } from '@/data/navigation';
import { isActive } from '@/lib/nav';

interface Props {
  links: NavLink[];
  cta: NavLink;
  pathname: string;
}

const FOCUSABLE = 'a[href], button:not([disabled])';

export default function MobileMenu({ links, cta, pathname }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const button = buttonRef.current;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        button?.focus();
        return;
      }
      // Cycle Tab focus through the toggle button + menu links only. Handled manually because the
      // panel is portaled to the end of <body>, so native tab order would jump into the page.
      if (event.key === 'Tab' && panel && button) {
        event.preventDefault();
        const items = [button, ...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
        const index = items.indexOf(document.activeElement as HTMLElement);
        const step = event.shiftKey ? -1 : 1;
        items[(index + step + items.length) % items.length].focus();
      }
    }

    // Close if the viewport grows to the desktop layout.
    const desktop = window.matchMedia('(min-width: 80rem)');
    const onResize = () => desktop.matches && setOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/60 text-fg backdrop-blur transition hover:border-primary/60 hover:bg-surface"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {/* Portal to <body>: the header's backdrop-filter would otherwise trap this fixed panel inside it. */}
      {open &&
        createPortal(
        <div
          ref={panelRef}
          id="mobile-menu"
          className="animate-menu-in fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-bg/95 backdrop-blur-xl"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 sm:px-6">
            {links.map((link) => {
              const active = isActive(link.href, pathname);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 font-display text-xl font-medium transition hover:bg-surface-2 ${
                    active ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={cta.href}
              onClick={() => setOpen(false)}
              className="bg-action-gradient shadow-glow mt-6 inline-flex h-13 items-center justify-center rounded-full px-8 font-medium text-white"
            >
              {cta.label}
            </a>
          </nav>
        </div>,
          document.body,
        )}
    </>
  );
}
