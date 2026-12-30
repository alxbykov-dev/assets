"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe2, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { VERSION } from "@/lib/version";

const navItems = [
  { href: "#hero", label: "Главная" },
  { href: "#roadmap", label: "Дорожная карта" },
  { href: "#platforms", label: "Платформы" },
  { href: "#ratings", label: "Рейтинг стран" },
  { href: "#offshore", label: "Оффшорная стратегия" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo + version (без даты — дата только в Footer) */}
          <a href="#hero" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/40 flex items-center justify-center overflow-hidden">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div className="absolute inset-0 bg-primary/10 blur-md group-hover:bg-primary/20 transition-colors" />
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm tracking-wide">DAF International</span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-primary/15 text-primary border border-primary/30">
                  {VERSION.version}
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Distressed Assets Fund
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: theme + CTA */}
          <div className="flex items-center gap-1.5">
            <ThemeSwitcher compact />
            <a
              href="#offshore"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Globe2 className="w-4 h-4" />
              <span className="hidden xl:inline">Стратегия фонда</span>
              <span className="xl:hidden">Фонд</span>
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 rounded-md hover:bg-secondary"
              aria-label="Меню"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <nav className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-2 px-3 py-2 mt-2 border-t border-border/60">
              <span className="text-xs text-muted-foreground">Версия:</span>
              <span className="text-xs font-mono font-semibold text-primary">{VERSION.version}</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
