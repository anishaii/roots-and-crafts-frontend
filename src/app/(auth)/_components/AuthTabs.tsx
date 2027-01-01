import Link from "next/link";
import { loginPath, registerPath } from "@/lib/redirect";
import { cn } from "@/lib/utils";

// The "Log in | Sign up" switch above the form.
export default function AuthTabs({ current, next }: { current: "login" | "register"; next: string | null }) {
  const tabs = [
    { id: "login", label: "Log in", href: loginPath(next) },
    { id: "register", label: "Sign up", href: registerPath(next) },
  ];
  return (
    <nav aria-label="Log in or sign up" className="grid grid-cols-2">
      {tabs.map(({ id, label, href }) => (
        <Link
          key={id}
          href={href}
          aria-current={id === current ? "page" : undefined}
          className={cn(
            "flex h-12 items-center justify-center border-b text-sm font-semibold transition-colors",
            id === current
              ? "border-primary shadow-[inset_0_-1px_0_0_var(--primary)]"
              : "border-input/25 text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
