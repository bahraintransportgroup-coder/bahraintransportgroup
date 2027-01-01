'use client';

import { Minus, Plus } from 'lucide-react';

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  less: string;
  more: string;
}

/** Number picker with two large buttons, easier to use on a phone than typing. */
export function Stepper({ label, value, min, max, onChange, less, more }: StepperProps) {
  const button = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-ink hover:border-gold-dark disabled:opacity-40';
  return (
    <div role="group" aria-label={label}>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      <div className="flex items-center gap-2">
        <button type="button" className={button} aria-label={`${less}: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus className="h-5 w-5" aria-hidden="true" /></button>
        <output className="min-w-[2.5rem] text-center text-lg font-semibold text-ink" aria-live="polite">{value}</output>
        <button type="button" className={button} aria-label={`${more}: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </div>
  );
}
