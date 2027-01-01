import Link from "next/link";

// Small pieces that log in and sign up share.
export function AuthHeading({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h1 className="section-title mt-7">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </>
  );
}

// "--- or ---" and the link to the other page
export function AuthSwitch({ question, href, label }: { question: string; href: string; label: string }) {
  return (
    <>
      <div aria-hidden className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-input/25" /> or <span className="h-px flex-1 bg-input/25" />
      </div>
      <p className="mt-7 text-center text-sm text-muted-foreground">
        {question}{" "}
        <Link href={href} className="border-b border-primary pb-px font-semibold text-foreground hover:text-primary">
          {label}
        </Link>
      </p>
    </>
  );
}
