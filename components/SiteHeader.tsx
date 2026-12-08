"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-paper-line bg-paper/90 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="font-display text-xl font-bold tracking-tight">MiningHub</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition ${
                isActive(item.href) ? "bg-ink text-white" : "text-ink-soft hover:bg-paper-tint hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link href="/auth/login" className="rounded-full px-4 py-2 text-[15px] font-medium text-ink-soft hover:text-ink">
            Sign in
          </Link>
          <Link href="/projects/new" className="btn-primary py-2.5">
            Share a project
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-paper-line md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-paper-line bg-paper md:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  isActive(item.href) ? "bg-ink text-white" : "hover:bg-paper-tint"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link href="/auth/login" onClick={() => setOpen(false)} className="btn-ghost">
                Sign in
              </Link>
              <Link href="/projects/new" onClick={() => setOpen(false)} className="btn-primary">
                Share a project
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
