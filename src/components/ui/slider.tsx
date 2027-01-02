"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

// A slider with one round handle per value. "labels" names the handles for screen readers.
function Slider({
  className,
  labels,
  valueText,
  value = [],
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & { labels: string[]; valueText: (value: number) => string }) {
  return (
    <SliderPrimitive.Root
      value={value}
      className={cn("relative flex h-11 w-full touch-none items-center select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-0.5 grow rounded-full bg-border">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
      </SliderPrimitive.Track>
      {labels.map((label, index) => (
        <SliderPrimitive.Thumb
          key={label}
          aria-label={label}
          aria-valuetext={valueText(value[index])}
          className="relative block size-5 cursor-grab rounded-full border-2 border-primary bg-background before:absolute before:-inset-3 active:cursor-grabbing"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
