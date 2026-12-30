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
  ExternalLink,
  Building2,
  FileText,
  ShieldCheck,
  Users,
  HelpCircle,
  Search,
  HandCoins,
  PackageCheck,
  Info,
  MapPin,
  TrendingUp,
  Globe2,
} from "lucide-react";
import {
  platforms,
  legalEntities,
  categoryDescriptions,
  type Platform,
} from "@/lib/fund-data";
import { cn } from "@/lib/utils";

interface PlatformDialogProps {
  platform: Platform | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const regionStyles: Record<string, string> = {
  Americas: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  "Латинская Америка": "bg-orange-500/15 text-orange-300 border-orange-500/30",
  Океания: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  Африка: "bg-lime-500/15 text-lime-300 border-lime-500/30",
  "Европа ЕС": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Европа не-ЕС": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  "СНГ / бывший СССР": "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "Ближний Восток": "bg-rose-500/15 text-rose-300 border-rose-500/30",
  "Азия / Ближний Восток": "bg-pink-500/15 text-pink-300 border-pink-500/30",
  "Южная Азия": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  Эталон: "bg-primary/15 text-primary border-primary/30",
};

const auctionTypeStyles: Record<string, string> = {
  "Государственный": "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  "Коммерческий": "bg-blue-500/10 text-blue-300 border-blue-500/30",
  "Смешанный": "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

const agentRequiredStyles: Record<string, string> = {
  "Обязательно": "bg-red-500/15 text-red-300 border-red-500/40",
  "Рекомендуется": "bg-amber-500/15 text-amber-300 border-amber-500/40",
  "Не требуется": "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
};

const categoryEmoji: Record<string, string> = {
  residential: "🏠",
  commercial: "🏢",
  land: "🌍",
  cars: "🚗",
  trucks: "🚚",
  aviation: "✈️",
  equipment: "⚙️",
  production: "🏭",
  agriculture: "🌾",
  debtIndividual: "👤",
  debtCorporate: "📋",
  securities: "📈",
  intellectual: "💡",
  business: "💼",
  inventory: "📦",
  other: "🔒",
};

const categoryLabel: Record<string, string> = {
  residential: "Жилая недвижимость",
  commercial: "Коммерческая недвижимость",
  land: "Земля и участки",
  cars: "Легковые авто",
  trucks: "Грузовики и спецтехника",
  aviation: "Авиа и водный транспорт",
  equipment: "Оборудование и станки",
  production: "Производственные линии",
  agriculture: "С/х активы",
  debtIndividual: "Долги физических лиц",
  debtCorporate: "Долги юридических лиц",
  securities: "Ценные бумаги",
  intellectual: "Интеллектуальная собственность",
  business: "Бизнес как имущественный комплекс",
  inventory: "ТМЦ",
  other: "Прочее / конфискат",
};

export function PlatformDialog({ platform, open, onOpenChange }: PlatformDialogProps) {
  if (!platform) return null;

  const allowedEntities = (platform.allowedEntities ?? [])
    .map((id) => legalEntities.find((e) => e.id === id))
    .filter(Boolean);

  const activeCategories = Object.entries(platform.categories)
    .filter(([, v]) => v)
    .map(([k]) => k);

  const agent = platform.agentInfo;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto scroll-thin bg-card/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <span className="text-4xl shrink-0" aria-hidden>{platform.flag}</span>
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-xl sm:text-2xl">{platform.name}</DialogTitle>
              <DialogDescription className="text-sm">
                {platform.country} · <a href={`https://${platform.url}`} target="_blank" rel="noopener noreferrer" className="font-mono text-primary hover:underline inline-flex items-center gap-1">
                  {platform.url} <ExternalLink className="w-3 h-3" />
                </a>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("text-[11px]", regionStyles[platform.region])}>
              <MapPin className="w-3 h-3 mr-1" />
              {platform.region}
            </Badge>
            {platform.auctionType && (
              <Badge variant="outline" className={cn("text-[11px]", auctionTypeStyles[platform.auctionType])}>
                <ShieldCheck className="w-3 h-3 mr-1" />
                {platform.auctionType}
              </Badge>
            )}
            {platform.discount && <Badge variant="outline" className="text-[11px] border-primary/30 bg-primary/10 text-primary">
              <TrendingUp className="w-3 h-3 mr-1" />
              Скидка {platform.discount}
            </Badge>}
            {agent && (
              <Badge variant="outline" className={cn("text-[11px]", agentRequiredStyles[agent.required] ?? "bg-muted text-muted-foreground")}>
                <Users className="w-3 h-3 mr-1" />
                Агент: {agent.required}
              </Badge>
            )}
          </div>

          {/* Quick metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {platform.lots && (
              <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Лотов</div>
                <div className="text-sm font-semibold mt-1">{platform.lots}</div>
              </div>
            )}
            {platform.discount && (
              <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Скидка от рынка</div>
                <div className="text-sm font-semibold text-accent mt-1">{platform.discount}</div>
              </div>
            )}
            {platform.nonResident && (
              <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Нерезидентам</div>
                <div className="text-sm font-semibold mt-1">{platform.nonResident}</div>
              </div>
            )}
            {platform.auctionType && (
              <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Тип торгов</div>
                <div className="text-sm font-semibold mt-1">{platform.auctionType}</div>
              </div>
            )}
          </div>

          {/* Requirements */}
          {platform.requirements && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Требования для участия в торгах</h3>
              </div>
              <div className="rounded-lg border border-border/60 bg-background/40 p-3 text-sm leading-relaxed flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 text-primary/60 shrink-0" />
                <span>{platform.requirements}</span>
              </div>
            </div>
          )}

          {/* Asset categories */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <PackageCheck className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Категории активов ({activeCategories.length})</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {activeCategories.map((cat) => (
                <div
                  key={cat}
                  className="flex items-start gap-2 rounded-md border border-border/60 bg-background/40 p-2.5"
                >
                  <span className="text-lg shrink-0" aria-hidden>{categoryEmoji[cat]}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium">{categoryLabel[cat]}</div>
                    <div className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                      {categoryDescriptions[cat as keyof Platform["categories"]]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal entities */}
          {allowedEntities.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">
                  Какие юр.лица могут участвовать ({allowedEntities.length})
                </h3>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Для каждой формы участия показаны налоги, стоимость регистрации и ключевые особенности. Полное описание всех типов юр.лиц — в модуле ниже секции платформ.
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {allowedEntities.map((entity) => (
                  <div
                    key={entity!.id}
                    className="rounded-lg border border-border/60 bg-background/40 p-3"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl" aria-hidden>{entity!.flag}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-tight">{entity!.name}</div>
                        <div className="text-[10px] text-muted-foreground">{entity!.jurisdiction}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[10px] mb-2">
                      <div>
                        <div className="text-muted-foreground">Налог</div>
                        <div className="font-medium text-emerald-400">{entity!.taxRate}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Регистрация</div>
                        <div className="font-medium">{entity!.setupCost}</div>
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                      {entity!.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agent info */}
          {agent && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Местные агенты и посредники</h3>
              </div>
              <div className="rounded-lg border border-border/60 bg-gradient-to-br from-primary/5 to-transparent p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className={cn("text-[11px]", agentRequiredStyles[agent.required] ?? "")}>
                    Статус: {agent.required}
                  </Badge>
                  {agent.estimatedCost && (
                    <Badge variant="outline" className="text-[11px] border-accent/30 bg-accent/10 text-accent">
                      <HandCoins className="w-3 h-3 mr-1" />
                      {agent.estimatedCost}
                    </Badge>
                  )}
                </div>

                {agent.agentTypes && agent.agentTypes.length > 0 && (
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                      Типы агентов
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {agent.agentTypes.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center px-2 py-1 rounded-md text-[11px] border border-border bg-background/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {agent.howToFind && (
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                      <Search className="w-3 h-3" />
                      Как искать
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">{agent.howToFind}</p>
                  </div>
                )}

                {agent.typicalConditions && (
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                      <HelpCircle className="w-3 h-3" />
                      Типовые условия
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">{agent.typicalConditions}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <Separator />

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={`https://${platform.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Globe2 className="w-4 h-4" />
              Открыть {platform.url}
            </a>
            <p className="text-[10px] text-muted-foreground">
              Данные актуальны на декабрь 2026. Перед участием проверьте текущие правила на сайте аукциона.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
