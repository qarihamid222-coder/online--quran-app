'use client';

import { useState } from 'react';

/** A simple tap counter for dhikr that is repeated a set number of times. Nothing is stored. */
export function RepeatCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const done = count >= target;

  return (
    <div className="border-card-border bg-surface-soft mt-3 flex flex-wrap items-center gap-3 rounded-2xl border p-3">
      <button
        type="button"
        onClick={() => setCount((value) => (value >= target ? value : value + 1))}
        disabled={done}
        className="bg-cta text-primary-foreground ring-accent/50 inline-flex min-h-12 min-w-28 items-center justify-center rounded-full px-6 text-base font-semibold ring-1 transition hover:brightness-125 disabled:opacity-60"
      >
        {done ? 'Done ✓' : 'Tap to count'}
      </button>
      <p aria-live="polite" className="text-heading text-base font-semibold tabular-nums">
        {count} / {target}
      </p>
      <button
        type="button"
        onClick={() => setCount(0)}
        disabled={count === 0}
        className="text-primary inline-flex min-h-11 items-center px-2 text-sm font-medium underline-offset-2 hover:underline disabled:opacity-40"
      >
        Reset
      </button>
    </div>
  );
}
