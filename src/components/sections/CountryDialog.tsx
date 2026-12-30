"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Globe2,
  TrendingUp,
  Trophy,
  Medal,
  Award,
  Building2,
  Users,
  ExternalLink,
  Target,
  Star,
  MapPin,
  ShieldCheck,
  BarChart3,
} from "lucide-react";
import {
  countryRatings,
  platforms,
  countryAccess,
  legalEntities,
  type CountryRating,
} from "@/lib/fund-data";
import { cn } from "@/lib/utils";

interface CountryDialogProps {
  country: CountryRating | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const scoreColumns: { key: keyof CountryRating["scores"]; label: string; description: string }[] = [
  { key: "discount", label: "Скидка от рынка", description: "Насколько ниже рыночной цены можно купить актив на аукционах" },
  { key: "lots", label: "Объём лотов", description: "Количество доступных лотов на аукционах страны" },
  { key: "online", label: "Онлайн-торги", description: "Развитость онлайн-участия в торгах" },
  { key: "nonResident", label: "Доступ нерезидентам", description: "Лёгкость участия иностранцев в торгах" },
  { key: "transparency", label: "Прозрачность сделок", description: "Прозрачность процессов и документации" },
  { key: "legal", label: "Правовая защита", description: "Сила правовой системы и защиты собственности" },
  { key: "ease", label: "Простота входа", description: "Лёгкость регистрации и начала участия" },
  { key: "growth", label: "Перспектива роста", description: "Потенциал роста рынка в ближайшие годы" },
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
      return { cls: "bg-primary/15 text-primary border-primary/40", icon: Trophy, label: "Топ приоритет — рекомендуется для первого входа" };
    case "★★":
      return { cls: "bg-amber-500/15 text-amber-300 border-amber-500/40", icon: Medal, label: "Хороший выбор" };
    case "★":
      return { cls: "bg-orange-500/15 text-orange-300 border-orange-500/40", icon: Award, label: "Нишевый рынок" };
    default:
      return { cls: "bg-red-500/15 text-red-300 border-red-500/40", icon: Award, label: "Не рекомендуется" };
  }
}

/** Нормализует имя страны для сопоставления с платформами и countryAccess */
function normalizeCountryName(name: string): string {
  // Убираем пометки в скобках и лишние пробелы
  return name
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/\s*\/.*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function CountryDialog({ country, open, onOpenChange }: CountryDialogProps) {
  if (!country) return null;

  const normalized = normalizeCountryName(country.country);
  // Находим платформы этой страны
  const countryPlatforms = platforms.filter((p) => {
    const pNorm = normalizeCountryName(p.country);
    return pNorm === normalized || p.country.includes(normalized) || normalized.includes(pNorm);
  });

  // Находим доступ через SPV
  const access = countryAccess.find((c) => {
    const cNorm = normalizeCountryName(c.country);
    return cNorm === normalized || c.country.includes(normalized) || normalized.includes(cNorm);
  });

  // Находим юр.лица, разрешённые для платформ этой страны
  const allowedEntityIds = new Set<string>();
  countryPlatforms.forEach((p) => {
    (p.allowedEntities ?? []).forEach((id) => allowedEntityIds.add(id));
  });
  const countryEntities = Array.from(allowedEntityIds)
    .map((id) => legalEntities.find((e) => e.id === id))
    .filter(Boolean);

  // Находим агентов для платформ этой страны
  const agentRequiredSet = new Set<string>();
  countryPlatforms.forEach((p) => {
    if (p.agentInfo?.required) agentRequiredSet.add(p.agentInfo.required);
  });

  // Местоположение в рейтинге
  const sortedRatings = [...countryRatings].sort((a, b) => b.total - a.total);
  const rank = sortedRatings.findIndex((c) => c.country === country.country) + 1;

  const priority = priorityBadge(country.priority);
  const PriorityIcon = priority.icon;
  const topScore = Math.max(...countryRatings.map((c) => c.total));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto scroll-thin bg-card/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <span className="text-5xl shrink-0" aria-hidden>{country.flag}</span>
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-2xl sm:text-3xl">{country.country}</DialogTitle>
              <DialogDescription className="text-sm flex items-center gap-2 flex-wrap mt-1">
                <span className="inline-flex items-center gap-1">
                  <Trophy className="w-3 h-3 text-primary" />
                  Место в рейтинге: <strong className="text-primary">#{rank}</strong> из {countryRatings.length}
                </span>
                <span className="text-muted-foreground/50">·</span>
                <span className="inline-flex items-center gap-1">
                  <BarChart3 className="w-3 h-3" />
                  Итог: <strong className="text-foreground">{country.total}</strong> / 80
                </span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          {/* Quick badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("text-[11px]", priority.cls)}>
              <PriorityIcon className="w-3 h-3 mr-1" />
              {priority.label}
            </Badge>
            <Badge variant="outline" className="text-[11px] border-primary/30 bg-primary/10 text-primary">
              <Star className="w-3 h-3 mr-1 fill-primary" />
              {country.priority}
            </Badge>
            {countryPlatforms.length > 0 && (
              <Badge variant="outline" className="text-[11px] border-accent/30 bg-accent/10 text-accent">
                <Building2 className="w-3 h-3 mr-1" />
                Платформ: {countryPlatforms.length}
              </Badge>
            )}
            {countryEntities.length > 0 && (
              <Badge variant="outline" className="text-[11px] border-blue-500/30 bg-blue-500/10 text-blue-300">
                <Users className="w-3 h-3 mr-1" />
                Юр.лиц: {countryEntities.length}
              </Badge>
            )}
          </div>

          {/* Recommendation */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Рекомендация</h3>
            </div>
            <div className="rounded-lg border border-border/60 bg-gradient-to-br from-primary/5 to-transparent p-4 text-sm leading-relaxed">
              {country.recommendation}
            </div>
          </div>

          {/* Total score with progress bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Итоговый балл</h3>
              </div>
              <span className="text-2xl font-bold text-primary text-glow-primary">{country.total}<span className="text-sm text-muted-foreground">/80</span></span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary via-amber-400 to-primary rounded-full"
                style={{ width: `${(country.total / topScore) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>0</span>
              <span>Топ: {topScore}</span>
            </div>
          </div>

          <Separator />

          {/* Scores breakdown */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Оценка по 8 критериям</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {scoreColumns.map((col) => {
                const val = country.scores[col.key];
                return (
                  <div
                    key={col.key}
                    className="rounded-lg border border-border/60 bg-background/40 p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium">{col.label}</span>
                      <span className={cn("inline-flex items-center justify-center w-7 h-7 rounded-md text-xs font-bold", scoreColor(val))}>
                        {val}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-snug">{col.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Platforms in this country */}
          {countryPlatforms.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">
                  Аукционные платформы в стране ({countryPlatforms.length})
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {countryPlatforms.map((p, idx) => (
                  <div
                    key={`${p.name}-${idx}`}
                    className="rounded-lg border border-border/60 bg-background/40 p-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">{p.name}</div>
                        <a
                          href={`https://${p.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono text-primary/70 hover:text-primary truncate inline-flex items-center gap-1"
                        >
                          {p.url}
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 mt-1">
                      {p.auctionType && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-muted/60 border border-border/60">
                          {p.auctionType}
                        </span>
                      )}
                      {p.discount && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-accent/10 text-accent border border-accent/30">
                          Скидка {p.discount}
                        </span>
                      )}
                    </div>
                    {p.requirements && (
                      <p className="text-[10px] text-muted-foreground leading-snug mt-2 line-clamp-2">
                        {p.requirements}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legal entities for this country */}
          {countryEntities.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">
                  Юр.лица для участия ({countryEntities.length})
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {countryEntities.map((entity) => (
                  <div
                    key={entity!.id}
                    className="rounded-lg border border-border/60 bg-background/40 p-3"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg" aria-hidden>{entity!.flag}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-tight">{entity!.shortName}</div>
                        <div className="text-[10px] text-muted-foreground">{entity!.jurisdiction}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1 text-[10px]">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        Налог: {entity!.taxRate}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-background/60 border border-border/60">
                        {entity!.setupCost}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SPV access info */}
          {access && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Доступ через SPV (оффшорный фонд)</h3>
              </div>
              <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Итог доступности:</span>
                  <Badge variant="outline" className={cn(
                    "text-[10px]",
                    access.overall === "best" ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                      : access.overall === "good" ? "bg-teal-500/15 text-teal-300 border-teal-500/40"
                        : access.overall === "ok" ? "bg-blue-500/15 text-blue-300 border-blue-500/40"
                          : access.overall === "conditional" ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                            : access.overall === "limited" ? "bg-orange-500/15 text-orange-300 border-orange-500/40"
                              : "bg-red-500/15 text-red-300 border-red-500/40"
                  )}>
                    {access.overall === "best" ? "✅✅✅ Лучший" : access.overall === "good" ? "✅✅ Отлично" : access.overall === "ok" ? "✅ Хорошо" : access.overall === "conditional" ? "⚠️ Условно" : access.overall === "limited" ? "❌ Ограничено" : "— Нет"}
                  </Badge>
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed">{access.structure}</p>
              </div>
            </div>
          )}

          {/* Agent requirements */}
          {agentRequiredSet.size > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Требования к местным агентам</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {Array.from(agentRequiredSet).map((req) => (
                  <Badge
                    key={req}
                    variant="outline"
                    className={cn(
                      "text-[11px]",
                      req === "Обязательно" ? "bg-red-500/15 text-red-300 border-red-500/40"
                        : req === "Рекомендуется" ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                          : "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                    )}
                  >
                    <Users className="w-3 h-3 mr-1" />
                    Агент: {req}
                  </Badge>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                Подробная информация о типах агентов, как их искать и типовых условиях — откройте карточку любой платформы выше.
              </p>
            </div>
          )}

          <Separator />

          {/* Footer */}
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] text-muted-foreground">
              Данные актуальны на декабрь 2026. Перед участием проверьте текущие правила на сайтах аукционов.
            </p>
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(`distressed assets auction ${country.country}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-background/60 hover:bg-secondary hover:border-primary/40 text-xs font-medium transition-colors shrink-0"
            >
              <Globe2 className="w-3.5 h-3.5" />
              Поиск в Google
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
