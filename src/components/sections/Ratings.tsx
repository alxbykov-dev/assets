"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart3, Star, Trophy, Medal, Award, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { countryRatings, stats, type CountryRating } from "@/lib/fund-data";
import { CountryDialog } from "./CountryDialog";

const scoreColumns: { key: keyof CountryRating["scores"]; label: string }[] = [
  { key: "discount", label: "Скидка" },
  { key: "lots", label: "Объём" },
  { key: "online", label: "Онлайн" },
  { key: "nonResident", label: "Нерезидент" },
  { key: "transparency", label: "Прозрачн." },
  { key: "legal", label: "Прав. защита" },
  { key: "ease", label: "Вход" },
  { key: "growth", label: "Рост" },
];

function scoreColor(s: number) {
  if (s >= 9) return "bg-emerald-500/80 text-white";
  if (s >= 7) return "bg-emerald-500/50 text-white";
  if (s >= 5) return "bg-amber-500/50 text-white";
  if (s >= 3) return "bg-orange-500/50 text-white";
  return "bg-red-500/50 text-white";
}

function priorityBadge(p: CountryRating["priority"]) {
  switch (p) {
    case "★★★":
      return { cls: "bg-primary/15 text-primary border-primary/40", icon: Trophy, label: "Топ приоритет" };
    case "★★":
      return { cls: "bg-amber-500/15 text-amber-300 border-amber-500/40", icon: Medal, label: "Хороший выбор" };
    case "★":
      return { cls: "bg-orange-500/15 text-orange-300 border-orange-500/40", icon: Award, label: "Нишевый" };
    default:
      return { cls: "bg-red-500/15 text-red-300 border-red-500/40", icon: Award, label: "Не рекомендуется" };
  }
}

export function Ratings() {
  const [sortBy, setSortBy] = useState<"total" | keyof CountryRating["scores"]>("total");
  const [selectedCountry, setSelectedCountry] = useState<CountryRating | null>(null);

  const sorted = useMemo(() => {
    const list = [...countryRatings];
    if (sortBy === "total") {
      list.sort((a, b) => b.total - a.total);
    } else {
      list.sort((a, b) => b.scores[sortBy] - a.scores[sortBy]);
    }
    return list;
  }, [sortBy]);

  const top3 = sorted.slice(0, 3);
  const topScore = Math.max(...countryRatings.map((c) => c.total));

  return (
    <section id="ratings" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
            <BarChart3 className="w-3 h-3 mr-1.5" />
            РЕЙТИНГ СТРАН
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Сравнительный анализ {stats.ratedCountries} стран
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Оценка по 8 критериям (0–10 баллов): скидка от рынка, объём лотов, онлайн-торги, доступ нерезидентам, прозрачность, правовая защита, простота входа и перспектива роста. Итог — сумма баллов из 80.
          </p>
        </motion.div>

        {/* Top 3 podium */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {top3.map((c, idx) => {
            const badge = priorityBadge(c.priority);
            const Icon = badge.icon;
            const rankCls =
              idx === 0
                ? "border-primary/60 from-primary/15 to-transparent border-glow-gold"
                : idx === 1
                  ? "border-amber-500/40 from-amber-500/10 to-transparent"
                  : "border-orange-500/40 from-orange-500/10 to-transparent";
            return (
              <motion.div
                key={c.country}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedCountry(c)}
                className={cn(
                  "relative rounded-2xl border bg-gradient-to-br backdrop-blur-sm p-5 cursor-pointer hover:scale-[1.02] transition-transform group",
                  rankCls,
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl" aria-hidden>{c.flag}</span>
                    <div>
                      <div className="font-semibold text-base group-hover:text-primary transition-colors">{c.country}</div>
                      <div className="text-xs text-muted-foreground">{c.recommendation}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary text-glow-gold leading-none">
                      {c.total}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1">/ 80</div>
                  </div>
                </div>
                <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-medium", badge.cls)}>
                  <Icon className="w-3 h-3" />
                  {badge.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sortable controls */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-xs text-muted-foreground mr-1">Сортировать по:</span>
          <button
            onClick={() => setSortBy("total")}
            className={cn(
              "px-3 py-1 text-xs rounded-full border transition-colors",
              sortBy === "total"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card/60 border-border text-muted-foreground hover:text-foreground",
            )}
          >
            Итоговому баллу
          </button>
          {scoreColumns.map((col) => (
            <button
              key={col.key}
              onClick={() => setSortBy(col.key)}
              className={cn(
                "px-3 py-1 text-xs rounded-full border transition-colors",
                sortBy === col.key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card/60 border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {col.label}
            </button>
          ))}
        </div>

        {/* Full table */}
        <Card className="bg-card/60 backdrop-blur-sm border-border/70 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/60">
                  <TableHead className="sticky left-0 bg-card/95 backdrop-blur-sm z-10 min-w-[200px]">Страна</TableHead>
                  {scoreColumns.map((c) => (
                    <TableHead key={c.key} className="text-center min-w-[80px]">
                      {c.label}
                    </TableHead>
                  ))}
                  <TableHead className="text-center min-w-[80px]">Итого</TableHead>
                  <TableHead className="min-w-[180px]">Рекомендация</TableHead>
                  <TableHead className="text-center min-w-[100px]">Приоритет</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((c, idx) => (
                  <TableRow
                    key={c.country}
                    onClick={() => setSelectedCountry(c)}
                    className={cn(
                      "border-border/40 hover:bg-secondary/40 cursor-pointer transition-colors group",
                      idx === 0 && "bg-primary/5",
                    )}
                  >
                    <TableCell className="sticky left-0 bg-card/95 backdrop-blur-sm z-10 font-medium">
                      <div className="flex items-center gap-2">
                        <span className="text-xl shrink-0" aria-hidden>{c.flag}</span>
                        <span className="truncate group-hover:text-primary transition-colors">{c.country}</span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground/40 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                      </div>
                    </TableCell>
                    {scoreColumns.map((col) => {
                      const val = c.scores[col.key];
                      return (
                        <TableCell key={col.key} className="text-center p-2">
                          <span
                            className={cn(
                              "inline-flex items-center justify-center w-8 h-8 rounded-md text-xs font-semibold",
                              scoreColor(val),
                            )}
                          >
                            {val}
                          </span>
                        </TableCell>
                      );
                    })}
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-bold text-base text-primary">{c.total}</span>
                        <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-amber-400 rounded-full"
                            style={{ width: `${(c.total / topScore) * 100}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{c.recommendation}</TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm" title={c.priority}>
                        {c.priority === "❌" ? (
                          <span className="text-red-400">❌</span>
                        ) : (
                          <span className="text-primary">{c.priority}</span>
                        )}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span>Легенда:</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500/80" /> 9–10
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500/50" /> 7–8
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-500/50" /> 5–6
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-orange-500/50" /> 3–4
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-red-500/50" /> 1–2
          </span>
          <span className="ml-auto inline-flex items-center gap-1">
            <Star className="w-3 h-3 text-primary" />
            ★★★ — рекомендуется для первого входа
          </span>
        </div>

        {/* Hint about clickable rows */}
        <div className="mt-3 text-xs text-muted-foreground/80 flex items-center gap-2">
          <ChevronRight className="w-3 h-3" />
          <span>
            <span className="text-primary font-medium">Подсказка:</span> кликните на любую страну в таблице, чтобы увидеть подробную карточку — с баллами по 8 критериям, платформами этой страны, разрешёнными юр.лицами и требованиями к агентам.
          </span>
        </div>

        {/* Country Dialog */}
        <CountryDialog
          country={selectedCountry}
          open={selectedCountry !== null}
          onOpenChange={(o) => {
            if (!o) setSelectedCountry(null);
          }}
        />
      </div>
    </section>
  );
}
