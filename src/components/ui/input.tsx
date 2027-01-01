import * as React from "react";
import { cn } from "@/lib/utils";

// "line" is the underlined box on log in and sign up, "box" has a border all around.
function Input({
  className,
  variant = "line",
  ...props
}: React.ComponentProps<"input"> & { variant?: "line" | "box" }) {
  return (
    <input
      data-slot="input"
      className={cn(
        "w-full min-w-0 text-base text-foreground sm:text-sm placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60",
        variant === "line"
          ? "h-11 border-b border-input bg-transparent px-1 outline-none focus-visible:border-foreground focus-visible:shadow-[0_1px_0_0_var(--foreground)] aria-invalid:border-destructive"
          : "h-12 rounded-lg border-[1.5px] border-foreground bg-background px-4 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
