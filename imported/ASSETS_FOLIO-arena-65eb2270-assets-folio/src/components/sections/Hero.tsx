"use client";

import { motion } from "framer-motion";
import { ArrowDown, Building2, Car, Plane, FileText, Landmark, Briefcase } from "lucide-react";
import { stats } from "@/lib/fund-data";

const heroStats = [
  { label: "Аукционных платформ", value: stats.platforms, suffix: "", icon: Building2 },
  { label: "Стран в рейтинге", value: stats.ratedCountries, suffix: "", icon: Landmark },
  { label: "Юрисдикций для фонда", value: stats.jurisdictions, suffix: "", icon: Briefcase },
  { label: "Фазы развития", value: stats.roadmapPhases, suffix: "", icon: FileText },
];

const floatingBadges = [
  { icon: Car, label: "Авто 125K+ лотов", color: "from-amber-500/20 to-amber-500/5" },
  { icon: Building2, label: "Недвижимость 55K+", color: "from-emerald-500/20 to-emerald-500/5" },
  { icon: Plane, label: "Авиа / спецтехника", color: "from-blue-500/20 to-blue-500/5" },
  { icon: Briefcase, label: "Бизнесы и долги", color: "from-violet-500/20 to-violet-500/5" },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Стратегия 2025–2028+ · Обновлено декабрь 2026
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-6">
              Международный фонд
              <br />
              <span className="bg-gradient-to-r from-primary via-amber-300 to-primary bg-clip-text text-transparent text-glow-gold">
                дистрессовых активов
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              Полная инвестиционная стратегия: {stats.platforms} мировых аукционов, {stats.countries} стран, оффшорная структура фонда с SPV, дорожная карта на 4 фазы — от первых пилотных сделок $5K до мультистранового масштабирования $1M+.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Изучить стратегию
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#platforms"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border bg-card/60 backdrop-blur-sm hover:bg-card transition-colors"
              >
                Смотреть платформы
              </a>
            </div>

            {/* Floating asset badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {floatingBadges.map((b, i) => (
                <motion.div
                  key={b.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border border-border/60 bg-gradient-to-br ${b.color} backdrop-blur-sm`}
                >
                  <b.icon className="w-4 h-4 text-foreground/80" />
                  <span className="text-xs font-medium">{b.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right stats panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent rounded-3xl blur-2xl" />

              <div className="relative rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-widest">
                      Ключевые метрики
                    </div>
                    <div className="text-lg font-semibold mt-1">Снимок стратегии</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary text-glow-gold">
                      {stats.topRoi}
                    </div>
                    <div className="text-[10px] text-muted-foreground">ROI на 1-й фазе</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {heroStats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-border/60 bg-background/40 p-4 hover:border-primary/40 transition-colors"
                    >
                      <s.icon className="w-5 h-5 text-primary mb-2" />
                      <div className="text-2xl font-bold">{s.value}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border/60 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-sm font-semibold text-accent">{stats.totalLots}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">лотов в мире</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-accent">{stats.minEntry}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">мин. вход</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-accent">{stats.targetIrr}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">IRR цель</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
