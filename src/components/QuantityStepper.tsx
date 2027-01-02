"use client";

import { Minus, Plus } from "lucide-react";

const STEP_BUTTON = "flex size-11 items-center justify-center disabled:opacity-35 [&_svg]:size-4";

// - 1 +
export default function QuantityStepper({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex w-fit items-center rounded-lg border border-border">
      <button
        type="button"
        aria-label="One less"
        disabled={value <= 1}
        onClick={() => onChange(Math.min(value - 1, max))}
        className={STEP_BUTTON}
      >
        <Minus aria-hidden />
      </button>
      <span role="status" className="w-8 text-center text-base font-semibold">
        {value}
      </span>
      <button
        type="button"
        aria-label="One more"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={STEP_BUTTON}
      >
        <Plus aria-hidden />
      </button>
    </div>
  );
}
