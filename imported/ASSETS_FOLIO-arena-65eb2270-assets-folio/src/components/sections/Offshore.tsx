"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Landmark, MapPin, Workflow, CheckSquare, Star, CheckCircle2, AlertCircle, XCircle, ArrowRight, Building2, FileText, Banknote, ChevronRight, Target, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { jurisdictions, countryAccess, fundSteps, launchTasks, legalEntities, type AccessLevel, type Priority, type Jurisdiction, type LegalEntity } from "@/lib/fund-data";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

const accessVisual: Record<AccessLevel, { label: string; cls: string }> = {
  best: { label: "✅✅✅ Лучший", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40" },
  good: { label: "✅✅ Отлично", cls: "bg-teal-500/15 text-teal-300 border-teal-500/40" },
  ok: { label: "✅ Хорошо", cls: "bg-blue-500/15 text-blue-300 border-blue-500/40" },
  conditional: { label: "⚠️ Условно", cls: "bg-amber-500/15 text-amber-300 border-amber-500/40" },
  limited: { label: "❌ Ограничено", cls: "bg-orange-500/15 text-orange-300 border-orange-500/40" },
  none: { label: "— Нет", cls: "bg-red-500/15 text-red-300 border-red-500/40" },
};

const priorityMeta: Record<Priority, { label: string; cls: string; dot: string }> = {
  critical: { label: "🔴 Критично", cls: "bg-red-500/10 border-red-500/40", dot: "bg-red-500" },
  high: { label: "🟠 Высокий", cls: "bg-orange-500/10 border-orange-500/40", dot: "bg-orange-500" },
  medium: { label: "🟡 Средний", cls: "bg-amber-500/10 border-amber-500/40", dot: "bg-amber-500" },
  planned: { label: "🟢 Плановый", cls: "bg-emerald-500/10 border-emerald-500/40", dot: "bg-emerald-500" },
};

function StatusIcon({ status }: { status: "not_started" | "in_progress" | "done" }) {
  if (status === "done") return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
  if (status === "in_progress") return <AlertCircle className="w-4 h-4 text-amber-400" />;
  return <XCircle className="w-4 h-4 text-muted-foreground/50" />;
}

function ratingColor(value: "Высокая" | "Средняя" | "Низкая" | "—") {
  if (value === "Высокая") return "text-emerald-400";
  if (value === "Средняя") return "text-amber-400";
  if (value === "Низкая") return "text-red-400";
  return "text-muted-foreground";
}

/** Карточка юрисдикции: показывает полную информацию + связанное юр.лицо */
function JurisdictionDialog({
  jurisdiction,
  legalEntity,
  open,
  onOpenChange,
}: {
  jurisdiction: Jurisdiction | null;
  legalEntity: LegalEntity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!jurisdiction) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto scroll-thin bg-card/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <span className="text-4xl shrink-0" aria-hidden>{jurisdiction.flag}</span>
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-xl sm:text-2xl">{jurisdiction.country}</DialogTitle>
              <DialogDescription className="text-sm">
                {jurisdiction.fundType}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-4 h-4",
                    i < jurisdiction.rating
                      ? "fill-primary text-primary"
                      : "fill-muted text-muted",
                  )}
                />
              ))}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          {/* Quick badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-[11px] border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
              <Banknote className="w-3 h-3 mr-1" />
              Налог: {jurisdiction.taxIncome}
            </Badge>
            <Badge variant="outline" className="text-[11px] border-primary/30 bg-primary/10 text-primary">
              Выход: {jurisdiction.taxExit}
            </Badge>
            <Badge variant="outline" className="text-[11px] border-accent/30 bg-accent/10 text-accent">
              <FileText className="w-3 h-3 mr-1" />
              {jurisdiction.timeline}
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              Мин. капитал: {jurisdiction.minCapital}
            </Badge>
          </div>

          {/* Full description */}
          {jurisdiction.fullDescription && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Landmark className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Подробное описание</h3>
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed">{jurisdiction.fullDescription}</p>
            </div>
          )}

          {/* Quick metrics grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Налог прибыль</div>
              <div className="text-sm font-semibold text-emerald-400 mt-1">{jurisdiction.taxIncome}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Налог выход</div>
              <div className="text-sm font-semibold mt-1">{jurisdiction.taxExit}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Мин. капитал</div>
              <div className="text-sm font-semibold mt-1">{jurisdiction.minCapital}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Срок</div>
              <div className="text-sm font-semibold mt-1">{jurisdiction.timeline}</div>
            </div>
          </div>

          <Separator />

          {/* Pros */}
          {jurisdiction.pros && jurisdiction.pros.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold">Преимущества ({jurisdiction.pros.length})</h3>
              </div>
              <ul className="space-y-1.5">
                {jurisdiction.pros.map((pro, i) => (
                  <li key={i} className="text-sm text-foreground/90 leading-relaxed flex items-start gap-2">
                    <span className="text-emerald-400 shrink-0 mt-0.5">+</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cons */}
          {jurisdiction.cons && jurisdiction.cons.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <X className="w-4 h-4 text-red-400" />
                <h3 className="text-sm font-semibold">Недостатки ({jurisdiction.cons.length})</h3>
              </div>
              <ul className="space-y-1.5">
                {jurisdiction.cons.map((con, i) => (
                  <li key={i} className="text-sm text-foreground/90 leading-relaxed flex items-start gap-2">
                    <span className="text-red-400 shrink-0 mt-0.5">−</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Separator />

          {/* Best for */}
          {jurisdiction.bestFor && jurisdiction.bestFor.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Кому подходит</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {jurisdiction.bestFor.map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs bg-primary/10 text-primary border border-primary/30"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Linked legal entity card */}
          {legalEntity && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-semibold">Связанное юр.лицо из «13 типов»</h3>
                </div>
                <div className="rounded-lg border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl" aria-hidden>{legalEntity.flag}</span>
                    <div>
                      <div className="font-semibold text-sm">{legalEntity.name}</div>
                      <div className="text-xs text-muted-foreground">{legalEntity.jurisdiction}</div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{legalEntity.description}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px]">
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Налог</div>
                      <div className="font-semibold text-emerald-400 text-xs">{legalEntity.taxRate}</div>
                    </div>
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Регистрация</div>
                      <div className="font-semibold text-xs">{legalEntity.setupCost}</div>
                    </div>
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Срок</div>
                      <div className="font-semibold text-xs">{legalEntity.setupTime}</div>
                    </div>
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Приватность</div>
                      <div className={cn("font-semibold text-xs", ratingColor(legalEntity.privacy))}>{legalEntity.privacy}</div>
                    </div>
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Банки</div>
                      <div className={cn("font-semibold text-xs", ratingColor(legalEntity.bankAcceptance))}>{legalEntity.bankAcceptance}</div>
                    </div>
                    <div className="rounded-md bg-background/40 p-2">
                      <div className="text-muted-foreground uppercase tracking-wider">Выход</div>
                      <div className="font-semibold text-xs">{legalEntity.exitTax}</div>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-3 pt-3 border-t border-border/40">
                    💡 Полное описание этого юр.лица с плюсами/минусами и сценариями — в секции «Платформы» → модуль «13 типов юридических лиц».
                  </p>
                </div>
              </div>
            </>
          )}

          <Separator />

          <p className="text-[10px] text-muted-foreground">
            Данные актуальны на декабрь 2026. Перед регистрацией консультируйтесь с местным юристом.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Offshore() {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<Jurisdiction | null>(null);

  const selectedLegalEntity = selectedJurisdiction?.legalEntityId
    ? legalEntities.find((e) => e.id === selectedJurisdiction.legalEntityId) ?? null
    : null;

  return (
    <section id="offshore" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
            <Landmark className="w-3 h-3 mr-1.5" />
            ОФФШОРНАЯ СТРАТЕГИЯ
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Структура международного инвестиционного фонда
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Полная стратегия запуска: выбор юрисдикции для фонда, страны для покупки активов через SPV, типовая 5-шаговая структура и 12 задач для запуска с приоритетами и бюджетом.
          </p>
        </motion.div>

        <Tabs defaultValue="jurisdictions" className="space-y-6">
          <TabsList className="flex flex-wrap h-auto bg-card/60 backdrop-blur-sm border border-border/60 p-1">
            <TabsTrigger value="jurisdictions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Landmark className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Блок 1:</span> Юрисдикции
            </TabsTrigger>
            <TabsTrigger value="countries" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <MapPin className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Блок 2:</span> Страны покупки
            </TabsTrigger>
            <TabsTrigger value="structure" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Workflow className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Блок 3:</span> Структура
            </TabsTrigger>
            <TabsTrigger value="tasks" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <CheckSquare className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Блок 4:</span> Задачи запуска
            </TabsTrigger>
          </TabsList>

          {/* BLOCK 1: Jurisdictions */}
          <TabsContent value="jurisdictions" className="space-y-4 mt-0">
            <div className="text-sm text-muted-foreground">
              Где регистрировать фонд — 7 юрисдикций с различными налоговыми режимами. Рейтинг учитывает налоги, минимальный капитал, срок открытия и репутацию. <span className="text-primary font-medium">Кликните на карточку, чтобы увидеть подробное описание, плюсы/минусы и связанное юр.лицо из 13 типов.</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {jurisdictions.map((j, idx) => (
                <motion.div
                  key={j.country}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card
                    onClick={() => setSelectedJurisdiction(j)}
                    className="h-full bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 hover:bg-card/80 transition-all p-5 cursor-pointer relative group"
                  >
                    {/* Click hint */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium bg-primary/15 text-primary border border-primary/30">
                        Подробнее <ChevronRight className="w-2.5 h-2.5" />
                      </span>
                    </div>

                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl" aria-hidden>{j.flag}</span>
                        <div>
                          <div className="font-semibold text-sm group-hover:text-primary transition-colors">{j.country}</div>
                          <div className="text-xs text-muted-foreground">{j.fundType}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-3 h-3",
                              i < j.rating
                                ? "fill-primary text-primary"
                                : "fill-muted text-muted",
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                      <div className="rounded-md bg-background/40 p-2">
                        <div className="text-[10px] text-muted-foreground uppercase">Налог прибыль</div>
                        <div className="font-semibold text-emerald-400">{j.taxIncome}</div>
                      </div>
                      <div className="rounded-md bg-background/40 p-2">
                        <div className="text-[10px] text-muted-foreground uppercase">Налог выход</div>
                        <div className="font-semibold text-emerald-400">{j.taxExit}</div>
                      </div>
                      <div className="rounded-md bg-background/40 p-2">
                        <div className="text-[10px] text-muted-foreground uppercase">Мин. капитал</div>
                        <div className="font-semibold">{j.minCapital}</div>
                      </div>
                      <div className="rounded-md bg-background/40 p-2">
                        <div className="text-[10px] text-muted-foreground uppercase">Срок</div>
                        <div className="font-semibold">{j.timeline}</div>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed pt-3 border-t border-border/40">
                      {j.note}
                    </p>

                    {/* Hint about legal entity link */}
                    {j.legalEntityId && (
                      <div className="mt-3 pt-3 border-t border-border/40 flex items-center gap-1.5 text-[10px] text-primary/70">
                        <Building2 className="w-3 h-3" />
                        <span>Связано с юр.лицом в «13 типов»</span>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Jurisdiction Dialog */}
            <JurisdictionDialog
              jurisdiction={selectedJurisdiction}
              legalEntity={selectedLegalEntity}
              open={selectedJurisdiction !== null}
              onOpenChange={(o) => {
                if (!o) setSelectedJurisdiction(null);
              }}
            />
          </TabsContent>

          {/* BLOCK 2: Country access matrix */}
          <TabsContent value="countries" className="space-y-4 mt-0">
            <div className="text-sm text-muted-foreground">
              Топ стран для покупки активов через оффшорный фонд. Доступность по 5 классам активов + структура входа (SPV).
            </div>
            <Card className="bg-card/60 backdrop-blur-sm border-border/70 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/60 bg-background/40">
                      <th className="text-left p-3 font-medium sticky left-0 bg-card/95 backdrop-blur-sm z-10 min-w-[160px]">Страна</th>
                      <th className="text-center p-3 font-medium">🏠 Жилая</th>
                      <th className="text-center p-3 font-medium">🏢 Коммерч.</th>
                      <th className="text-center p-3 font-medium">🚗 Транспорт</th>
                      <th className="text-center p-3 font-medium">💼 Бизнес/долги</th>
                      <th className="text-center p-3 font-medium">📈 Цен. бум.</th>
                      <th className="text-left p-3 font-medium min-w-[260px]">Структура входа</th>
                      <th className="text-center p-3 font-medium min-w-[140px]">Итог</th>
                    </tr>
                  </thead>
                  <tbody>
                    {countryAccess.map((c) => (
                      <tr key={c.country} className="border-b border-border/40 hover:bg-secondary/30">
                        <td className="p-3 sticky left-0 bg-card/95 backdrop-blur-sm z-10 font-medium">
                          <div className="flex items-center gap-2">
                            <span className="text-xl" aria-hidden>{c.flag}</span>
                            <span>{c.country}</span>
                          </div>
                        </td>
                        {(["residential", "commercial", "vehicles", "business", "securities"] as const).map((k) => {
                          const lvl = c[k];
                          const v = accessVisual[lvl];
                          return (
                            <td key={k} className="p-2 text-center">
                              <span
                                className={cn(
                                  "inline-block px-2 py-1 rounded text-[10px] font-medium border whitespace-nowrap",
                                  v.cls,
                                )}
                              >
                                {lvl === "best" ? "✅" : lvl === "none" ? "—" : lvl === "good" ? "✓" : lvl === "ok" ? "✓" : lvl === "conditional" ? "⚠" : "❌"}
                              </span>
                            </td>
                          );
                        })}
                        <td className="p-3 text-xs text-muted-foreground">{c.structure}</td>
                        <td className="p-3 text-center">
                          <span
                            className={cn(
                              "inline-block px-2.5 py-1 rounded-full text-[10px] font-medium border",
                              accessVisual[c.overall].cls,
                            )}
                          >
                            {accessVisual[c.overall].label}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span>Легенда:</span>
              {Object.entries(accessVisual).map(([k, v]) => (
                <span key={k} className={cn("px-2 py-0.5 rounded-full border", v.cls)}>
                  {v.label}
                </span>
              ))}
            </div>
          </TabsContent>

          {/* BLOCK 3: Fund structure (5 steps) */}
          <TabsContent value="structure" className="space-y-6 mt-0">
            <div className="text-sm text-muted-foreground">
              Типовая структура фонда: от регистрации до распределения прибыли. 5 шагов, реализующих модель GP/LP с SPV.
            </div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

              <div className="space-y-4">
                {fundSteps.map((s, idx) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-16"
                  >
                    <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center font-bold text-primary text-sm">
                      {idx + 1}
                    </div>

                    <Card className="bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 transition-colors p-5">
                      <div className="flex flex-wrap items-baseline gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{s.title}</h3>
                        <span className="text-xs font-mono text-primary">{s.step}</span>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3 mb-3">
                        <div className="rounded-md bg-background/40 p-3">
                          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                            <MapPin className="w-3 h-3" />
                            Где
                          </div>
                          <div className="text-sm font-medium">{s.place}</div>
                        </div>
                        <div className="rounded-md bg-background/40 p-3">
                          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                            <FileText className="w-3 h-3" />
                            Инструмент
                          </div>
                          <div className="text-sm font-medium">{s.instrument}</div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>

                      {idx < fundSteps.length - 1 && (
                        <div className="mt-3 flex items-center gap-1 text-xs text-primary/70">
                          <ArrowRight className="w-3 h-3" />
                          <span>Ведёт к: {fundSteps[idx + 1].title}</span>
                        </div>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Profit distribution highlight */}
            <Card className="bg-gradient-to-br from-primary/10 to-accent/5 border-primary/30 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Banknote className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Распределение прибыли</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-md bg-background/40 p-3">
                  <div className="text-xs text-muted-foreground mb-1">LP-инвесторы</div>
                  <div className="text-2xl font-bold text-primary">80%</div>
                  <div className="text-xs text-muted-foreground mt-1">после возврата капитала</div>
                </div>
                <div className="rounded-md bg-background/40 p-3">
                  <div className="text-xs text-muted-foreground mb-1">GP (Carried Interest)</div>
                  <div className="text-2xl font-bold text-accent">20%</div>
                  <div className="text-xs text-muted-foreground mt-1">управляющий партнёр</div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* BLOCK 4: Launch tasks */}
          <TabsContent value="tasks" className="space-y-4 mt-0">
            <div className="text-sm text-muted-foreground">
              12 задач для запуска фонда с приоритетами, горизонтом, бюджетом и ответственными. Текущий статус: 1 в процессе, 11 не начато.
            </div>

            {/* Progress overview */}
            <div className="grid sm:grid-cols-4 gap-3">
              <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-4">
                <div className="text-2xl font-bold text-red-400">
                  {launchTasks.filter((t) => t.priority === "critical").length}
                </div>
                <div className="text-xs text-muted-foreground">Критичных задач</div>
              </Card>
              <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-4">
                <div className="text-2xl font-bold text-orange-400">
                  {launchTasks.filter((t) => t.priority === "high").length}
                </div>
                <div className="text-xs text-muted-foreground">Высокий приоритет</div>
              </Card>
              <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-4">
                <div className="text-2xl font-bold text-amber-400">
                  {launchTasks.filter((t) => t.priority === "medium").length}
                </div>
                <div className="text-xs text-muted-foreground">Средний приоритет</div>
              </Card>
              <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-4">
                <div className="text-2xl font-bold text-emerald-400">
                  {launchTasks.filter((t) => t.priority === "planned").length}
                </div>
                <div className="text-xs text-muted-foreground">Плановых</div>
              </Card>
            </div>

            {/* Tasks list */}
            <div className="space-y-2">
              {launchTasks.map((t, idx) => {
                const meta = priorityMeta[t.priority];
                return (
                  <motion.div
                    key={t.task}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                  >
                    <Card className={cn("bg-card/60 backdrop-blur-sm border hover:bg-card/80 transition-colors p-4", meta.cls)}>
                      <div className="flex items-start gap-4">
                        <StatusIcon status={t.status} />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2 mb-1">
                            <h3 className="font-medium text-sm">{t.task}</h3>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                            <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border", meta.cls)}>
                              <span className={cn("w-1.5 h-1.5 rounded-full", meta.dot)} />
                              {meta.label}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Building2 className="w-3 h-3" />
                              {t.horizon}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Banknote className="w-3 h-3" />
                              {t.cost}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {t.who}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Overall progress */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Общий прогресс запуска</span>
                <span className="text-sm font-bold text-primary">
                  {Math.round((launchTasks.filter((t) => t.status === "done").length / launchTasks.length) * 100)}%
                </span>
              </div>
              <Progress
                value={(launchTasks.filter((t) => t.status === "done").length / launchTasks.length) * 100}
                className="h-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{launchTasks.filter((t) => t.status === "in_progress").length} в процессе</span>
                <span>{launchTasks.filter((t) => t.status === "done").length} завершено</span>
                <span>{launchTasks.filter((t) => t.status === "not_started").length} не начато</span>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
