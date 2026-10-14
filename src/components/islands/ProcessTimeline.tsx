import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { ProcessStep } from '@/data/home';
import { icons } from '@/lib/icons';

interface Props {
  steps: ProcessStep[];
  deliverablesLabel: string;
}

function StepIcon({ name, className }: { name: ProcessStep['icon']; className: string }) {
  const icon = icons[name];
  const fill = icon.kind === 'fill';
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? undefined : 'currentColor'}
      strokeWidth={fill ? undefined : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

/** Time each step stays active while autoplaying. */
const STEP_MS = 3500;

/**
 * Accessible tabs (WAI-ARIA tabs pattern) styled as a horizontal timeline.
 * Autoplay: when the section is on screen it moves 1 → 2 → … → 5 and loops, with the line
 * filling toward the next step. It pauses on hover/focus or off screen, stops for good once
 * the visitor picks a step, has a pause button, and never runs with prefers-reduced-motion.
 */
export default function ProcessTimeline({ steps, deliverablesLabel }: Props) {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const hold = useRef({ hover: false, focus: false, offscreen: true });
  const step = steps[active];
  const last = steps.length - 1;

  // Enable autoplay after hydration unless the visitor prefers reduced motion.
  useEffect(() => {
    const allowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanAutoplay(allowed);
    setAutoplay(allowed);
  }, []);

  // Track visibility so autoplay only runs while the timeline is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (hold.current.offscreen = !e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Drive the fill line and step changes from one animation-frame loop.
  useEffect(() => {
    const fill = fillRef.current;
    const span = Math.max(last, 1);
    if (!fill) return;
    if (!autoplay) {
      fill.style.transform = `scaleX(${active / span})`;
      return;
    }
    let elapsed = 0;
    let prev = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = now - prev;
      prev = now;
      const paused = hold.current.hover || hold.current.focus || hold.current.offscreen || document.hidden;
      if (!paused) elapsed += dt;
      const t = Math.min(elapsed / STEP_MS, 1);
      // Fill grows toward the next step; on the last step it stays full before looping.
      fill.style.transform = `scaleX(${active === last ? 1 : (active + t) / span})`;
      if (t >= 1) {
        setActive((a) => (a === last ? 0 : a + 1));
        return;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [active, autoplay, last]);

  // Any manual choice stops autoplay for good.
  function choose(index: number, focus = false) {
    setAutoplay(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (event.key in keys) {
      event.preventDefault();
      choose(keys[event.key], true);
    }
  }

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => (hold.current.hover = true)}
      onPointerLeave={() => (hold.current.hover = false)}
      onFocus={(e) => (hold.current.focus = !(e.target as HTMLElement).dataset.autoplayToggle)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hold.current.focus = false;
      }}
    >
      <div role="tablist" aria-label="Our process" className="relative grid grid-cols-5">
        {/* Track + progress fill, running between the centers of the first and last step */}
        <div className="absolute top-6 right-[10%] left-[10%] h-0.5 bg-border sm:top-7" aria-hidden="true">
          <div
            ref={fillRef}
            className={`bg-brand-gradient h-full origin-left ${autoplay ? '' : 'transition-transform duration-500 ease-out'}`}
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {steps.map((s, i) => {
          const selected = i === active;
          const reached = i <= active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`process-tab-${s.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`process-panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={onKeyDown}
              className="group relative flex flex-col items-center gap-3 rounded-xl px-1 pb-2 text-center"
            >
              <span
                className={`relative inline-flex size-12 items-center justify-center rounded-full border transition duration-300 sm:size-14 ${
                  reached
                    ? 'bg-action-gradient border-transparent text-on-accent'
                    : 'border-border bg-surface text-muted group-hover:border-primary/60 group-hover:text-highlight'
                } ${selected ? 'shadow-glow scale-110' : ''}`}
              >
                <StepIcon name={s.icon} className="size-5 sm:size-6" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.7rem] font-semibold tracking-widest text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`font-display text-xs font-semibold transition sm:text-base ${selected ? 'text-fg' : 'text-muted group-hover:text-highlight'}`}
                >
                  {s.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-10">
        {canAutoplay && (
          <button
            type="button"
            data-autoplay-toggle="true"
            onClick={() => setAutoplay((v) => !v)}
            aria-label={autoplay ? 'Pause the step animation' : 'Play the step animation'}
            title={autoplay ? 'Pause' : 'Play'}
            className="absolute -top-10 right-0 z-10 inline-flex size-8 items-center justify-center rounded-full border border-border bg-surface/80 text-muted backdrop-blur transition hover:border-highlight/70 hover:text-highlight"
          >
            <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {autoplay ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.14v13.72L19 12z" />}
            </svg>
          </button>
        )}
      <div
        key={step.id}
        id={`process-panel-${step.id}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${step.id}`}
        tabIndex={0}
        className="animate-fade-in grid gap-8 rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur sm:p-10 md:grid-cols-[1.4fr_1fr]"
      >
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-highlight uppercase">
            Step {String(active + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{step.title}</h3>
          <p className="mt-2 text-lg font-medium text-fg">{step.summary}</p>
          <p className="mt-4 text-muted">{step.description}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface-2/60 p-6">
          <p className="font-display text-sm font-semibold">{deliverablesLabel}</p>
          <ul className="mt-4 space-y-3">
            {step.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm text-muted">
                <StepIcon name="check" className="mt-0.5 size-4 shrink-0 text-highlight" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </div>
  );
}
