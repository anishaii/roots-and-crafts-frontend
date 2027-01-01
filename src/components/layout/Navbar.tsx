"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import AccountMenu from "@/components/layout/AccountMenu";
import Logo from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.catalogue, label: "Catalogue" },
  { href: ROUTES.craftStories, label: "Craft Stories" },
  { href: ROUTES.ourStory, label: "Our Story" },
  { href: ROUTES.contact, label: "Contact" },
];

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-lg transition-colors hover:text-primary [&_svg]:size-5"
    >
      {children}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const isActive = (href: string) => pathname === href || (href !== ROUTES.home && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 bg-background shadow-[0_1px_0_0_rgb(36_61_53/0.08)]">
      <div className="page-width flex h-[72px] items-center justify-between gap-2">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "border-b-2 border-transparent py-1 text-sm font-medium whitespace-nowrap transition-colors hover:text-primary",
                isActive(href) && "border-primary",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center lg:gap-1">
          {/* on a small phone search is in the menu */}
          <div className="hidden sm:block">
            <IconLink href={ROUTES.catalogue} label="Search the catalogue">
              <Search />
            </IconLink>
          </div>
          {user && (
            <div className="hidden sm:block">
              <IconLink href={ROUTES.favourites} label="Favourites">
                <Heart />
              </IconLink>
            </div>
          )}
          <IconLink href={ROUTES.cart} label="Cart">
            <ShoppingCart />
          </IconLink>

          <div className="ml-2 hidden lg:block">
            {user ? (
              <AccountMenu />
            ) : (
              <Button asChild>
                <Link href={ROUTES.register}>Sign up</Link>
              </Button>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden [&_svg]:size-6"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* menu on phones and tablets */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background shadow-lg lg:hidden"
        >
          <div className="page-width py-2">
            {[
              ...LINKS,
              { href: `${ROUTES.catalogue}#search`, label: "Search" },
              ...(user ? [{ href: ROUTES.favourites, label: "Favourites" }] : []),
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "flex h-12 items-center border-b border-border/60 text-sm font-medium",
                  isActive(href) && "text-primary",
                )}
              >
                {label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 py-4">
              {user ? (
                <>
                  <p className="text-sm break-words text-muted-foreground">
                    Logged in as <span className="font-semibold text-foreground">{user.fullName}</span>
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      close();
                      logout();
                    }}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild>
                    <Link href={ROUTES.register} onClick={close}>
                      Sign up
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={ROUTES.login} onClick={close}>
                      Log in
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
