"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, site, type PageId } from "@/lib/portfolio-data";

export function Header({
  current,
  onNavigate,
}: {
  current: PageId;
  onNavigate: (page: PageId) => void;
}) {
  const [open, setOpen] = useState(false);

  const go = (p: PageId) => {
    onNavigate(p);
    setOpen(false);
  };

  return (
    <header className="wix-header">
      <div className="wix-header-inner">
        {/* Logo */}
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-2.5"
          aria-label="Gauri — home"
        >
          <span className="wix-logo-square" />
          <span className="wix-logo-text">
            {site.name}
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="wix-desktop-nav">
          {navItems.map((item) => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  "wix-nav-button",
                  active
                    ? "text-blue"
                    : "text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open ? (
        <nav className="border-t border-hairline/70 bg-background md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {navItems.map((item) => {
              const active = current === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.id)}
                    className={cn(
                      "w-full rounded-lg px-3 py-3 text-left text-base font-medium transition-colors",
                      active
                        ? "bg-blue/8 text-blue"
                        : "text-ink hover:bg-cream",
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
