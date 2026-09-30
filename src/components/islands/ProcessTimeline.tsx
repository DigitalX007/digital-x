import { useRef, useState, type KeyboardEvent } from 'react';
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

/** Accessible tabs (WAI-ARIA tabs pattern) styled as a horizontal timeline. */
export default function ProcessTimeline({ steps, deliverablesLabel }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = steps[active];
  const progress = steps.length > 1 ? active / (steps.length - 1) : 0;

  function select(index: number) {
    setActive(index);
    tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = steps.length - 1;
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
      select(keys[event.key]);
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Our process" className="relative grid grid-cols-5">
        {/* Track + progress fill, running between the centers of the first and last step */}
        <div className="absolute top-6 right-[10%] left-[10%] h-0.5 bg-border sm:top-7" aria-hidden="true">
          <div
            className="bg-brand-gradient h-full origin-left transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${progress})` }}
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
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className="group relative flex flex-col items-center gap-3 rounded-xl px-1 pb-2 text-center"
            >
              <span
                className={`relative inline-flex size-12 items-center justify-center rounded-full border transition duration-300 sm:size-14 ${
                  reached
                    ? 'bg-action-gradient border-transparent text-white'
                    : 'border-border bg-surface text-muted group-hover:border-primary/60 group-hover:text-fg'
                } ${selected ? 'shadow-glow scale-110' : ''}`}
              >
                <StepIcon name={s.icon} className="size-5 sm:size-6" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.7rem] font-semibold tracking-widest text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`font-display text-xs font-semibold transition sm:text-base ${selected ? 'text-fg' : 'text-muted group-hover:text-fg'}`}
                >
                  {s.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={step.id}
        id={`process-panel-${step.id}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${step.id}`}
        tabIndex={0}
        className="animate-fade-in mt-10 grid gap-8 rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur sm:p-10 md:grid-cols-[1.4fr_1fr]"
      >
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase dark:text-cyan-brand">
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
                <StepIcon name="check" className="mt-0.5 size-4 shrink-0 text-primary dark:text-cyan-brand" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
