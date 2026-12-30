"use client";

import { useState, useRef, useEffect } from "react";
import { Palette, Moon, Sun, Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme, themeStyles } from "./theme-provider";
import { cn } from "@/lib/utils";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { mode, style, setMode, toggleMode, setStyle } = useTheme();
  const [open, setOpen] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  // Закрытие по клику вне поповера
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const currentStyle = themeStyles.find((s) => s.id === style) ?? themeStyles[0];

  return (
    <div className="relative flex items-center gap-1.5" ref={popRef}>
      {/* Mode toggle: light/dark */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMode}
        className="h-9 w-9 hover:bg-secondary"
        title={mode === "dark" ? "Переключить на светлую" : "Переключить на тёмную"}
        aria-label="Переключить тему"
      >
        {mode === "dark" ? (
          <Sun className="w-4 h-4 text-primary" />
        ) : (
          <Moon className="w-4 h-4 text-primary" />
        )}
      </Button>

      {/* Style picker */}
      <Button
        variant="ghost"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "h-9 px-2.5 gap-2 hover:bg-secondary",
          compact && "px-2",
        )}
        title="Выбрать визуальный стиль"
      >
        <Palette className="w-4 h-4 text-primary" />
        {!compact && (
          <>
            <span className="text-xs font-medium hidden sm:inline">
              {currentStyle.name}
            </span>
            <ChevronDown className="w-3 h-3 opacity-60" />
          </>
        )}
      </Button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-border bg-popover/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold">Визуальный стиль</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              4 палитры × {mode === "dark" ? "тёмная" : "светлая"} тема
            </p>
          </div>

          <div className="p-2 grid grid-cols-1 gap-1">
            {themeStyles.map((s) => {
              const isActive = s.id === style;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    setStyle(s.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors group",
                    isActive
                      ? "bg-primary/10 ring-1 ring-primary/40"
                      : "hover:bg-secondary/60",
                  )}
                >
                  {/* Swatch preview */}
                  <div
                    className="relative w-12 h-12 rounded-lg shrink-0 overflow-hidden border border-border"
                    style={{ background: s.swatch.bg }}
                  >
                    <div
                      className="absolute top-1 left-1 w-4 h-4 rounded-full"
                      style={{ background: s.swatch.primary }}
                    />
                    <div
                      className="absolute bottom-1 right-1 w-3 h-3 rounded-full"
                      style={{ background: s.swatch.accent }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{s.name}</span>
                      {isActive && (
                        <Check className="w-3.5 h-3.5 text-primary" />
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {s.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer: mode toggle */}
          <div className="border-t border-border/60 p-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-medium">Режим</div>
              <div className="text-[10px] text-muted-foreground">
                {mode === "dark" ? "Тёмная (по умолчанию)" : "Светлая"}
              </div>
            </div>
            <div className="flex rounded-md border border-border overflow-hidden">
              <button
                onClick={() => setMode("dark")}
                className={cn(
                  "px-3 py-1.5 text-xs flex items-center gap-1.5",
                  mode === "dark"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary",
                )}
              >
                <Moon className="w-3 h-3" />
                Dark
              </button>
              <button
                onClick={() => setMode("light")}
                className={cn(
                  "px-3 py-1.5 text-xs flex items-center gap-1.5",
                  mode === "light"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary",
                )}
              >
                <Sun className="w-3 h-3" />
                Light
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
