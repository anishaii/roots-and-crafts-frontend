import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-width flex flex-col items-center py-24 text-center lg:py-36">
      <p className="section-label text-crimson">Still in the workshop</p>
      <h1 className="section-title mt-3">This page isn&apos;t here</h1>
      <p className="mt-4 max-w-md text-muted-foreground">We may still be making it, or the address may be wrong.</p>
      <Button asChild size="lg" className="mt-8">
        <Link href={ROUTES.home}>Back to the home page</Link>
      </Button>
    </div>
  );
}
