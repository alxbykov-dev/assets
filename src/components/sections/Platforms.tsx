"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ExternalLink,
  Filter,
  Globe2,
  Info,
  ShieldCheck,
  Building2,
  FileText,
  ChevronRight,
  Users,
  HandCoins,
  HelpCircle,
  PackageCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";
import {
  platforms,
  categoryDescriptions,
  legalEntities,
  agentTypeTemplates,
  type Platform,
  type Region,
  type LegalEntity,
} from "@/lib/fund-data";
import { cn } from "@/lib/utils";
import { PlatformDialog } from "./PlatformDialog";
import { LegalEntityDialog } from "./LegalEntityDialog";

const regions: ("Все" | Region)[] = [
  "Все",
  "Americas",
  "Латинская Америка",
  "Океания",
  "Африка",
  "Европа ЕС",
  "Европа не-ЕС",
  "СНГ / бывший СССР",
  "Ближний Восток",
  "Азия / Ближний Восток",
  "Южная Азия",
  "Эталон",
];

const categoryLabels: Record<keyof Platform["categories"], { label: string; emoji: string }> = {
  residential: { label: "Жилая недвиж.", emoji: "🏠" },
  commercial: { label: "Коммерч.", emoji: "🏢" },
  land: { label: "Земля", emoji: "🌍" },
  cars: { label: "Авто", emoji: "🚗" },
  trucks: { label: "Грузовики", emoji: "🚚" },
  aviation: { label: "Авиа/водн.", emoji: "✈️" },
  equipment: { label: "Оборуд.", emoji: "⚙️" },
  production: { label: "Произв.", emoji: "🏭" },
  agriculture: { label: "С/х", emoji: "🌾" },
  debtIndividual: { label: "Долги физ.", emoji: "👤" },
  debtCorporate: { label: "Долги юр.", emoji: "📋" },
  securities: { label: "Цен. бум.", emoji: "📈" },
  intellectual: { label: "Интел. соб.", emoji: "💡" },
  business: { label: "Бизнес", emoji: "💼" },
  inventory: { label: "ТМЦ", emoji: "📦" },
  other: { label: "Прочее", emoji: "🔒" },
};

const regionStyles: Record<Region, string> = {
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

const auctionTypeStyles: Record<NonNullable<Platform["auctionType"]>, string> = {
  "Государственный": "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  "Коммерческий": "bg-blue-500/10 text-blue-300 border-blue-500/30",
  "Смешанный": "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

export function Platforms() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<string>("Все");
  const [auctionType, setAuctionType] = useState<string>("Все");
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return platforms.filter((p) => {
      if (region !== "Все" && p.region !== region) return false;
      if (auctionType !== "Все" && p.auctionType !== auctionType) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.url.toLowerCase().includes(q)
      );
    });
  }, [search, region, auctionType]);

  return (
    <section id="platforms" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8"
        >
          <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
            <Globe2 className="w-3 h-3 mr-1.5" />
            АУКЦИОННЫЕ ПЛАТФОРМЫ
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {platforms.length} мировых аукционов дистрессовых активов
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Государственные и коммерческие аукционы по регионам мира: Americas, Латинская Америка (Пуэрто-Рико, Бразилия, Мексика и др.), Европа, СНГ, Ближний Восток (Саудовская Аравия, Катар, ОАЭ, Бахрейн, Израиль, Оман), Азия (Китай, Япония, Филиппины, Индонезия/Бали, Вьетнам, Таиланд, Малайзия и др.), Южная Азия (Индия, Пакистан, Бангладеш) и Африка (Кения).
          </p>
          <p className="text-sm text-muted-foreground mt-3">Источники новых карточек: {[
            ["FINA", "https://www.fina.hr/en/e-auction"],
            ["Словения — e-Justice", "https://e-justice.europa.eu/topics/court-procedures/judicial-auctions/si_en"],
            ["Греция — e-Justice", "https://e-justice.europa.eu/topics/court-procedures/judicial-auctions/el_en"],
            ["Венгрия — e-Justice", "https://e-justice.europa.eu/topics/taking-legal-action/my-e-justice-space/hu_en"],
            ["Чехия — e-Justice", "https://e-justice.europa.eu/topics/court-procedures/judicial-auctions/cz_en"],
            ["KRA", "https://www.kra.go.ke/helping-tax-payers/faqs/customs-public-auctions"],
            ["Turners", "https://www.turners.co.nz/Trucks-Machinery/Auctions/"],
            ["IRS", "https://www.irs.gov/businesses/small-businesses-self-employed/auctions-of-real-and-personal-property"],
            ["GSA — USA.gov", "https://www.usa.gov/real-estate-sales"],
          ].map(([label, url], i) => <span key={url}>{i > 0 && " · "}<a className="text-primary hover:underline" href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}.</p>
        </motion.div>

        {/* Filter controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск по названию, стране или домену..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card/60 backdrop-blur-sm"
            />
          </div>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="sm:w-56 bg-card/60 backdrop-blur-sm">
              <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {regions.map((r) => (
                <SelectItem key={r} value={r}>
                  {r === "Все" ? "Все регионы" : r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={auctionType} onValueChange={setAuctionType}>
            <SelectTrigger className="sm:w-52 bg-card/60 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 mr-2 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Все">Все типы</SelectItem>
              <SelectItem value="Государственный">Государственные</SelectItem>
              <SelectItem value="Коммерческий">Коммерческие</SelectItem>
              <SelectItem value="Смешанный">Смешанные</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Result count + category legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="text-xs text-muted-foreground">
            Найдено платформ: <span className="text-foreground font-semibold">{filtered.length}</span> из {platforms.length}
          </div>
          <TooltipProvider delayDuration={200}>
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[10px] text-muted-foreground mr-1">Категории:</span>
              {Object.entries(categoryLabels).slice(0, 8).map(([key, val]) => (
                <Tooltip key={key}>
                  <TooltipTrigger asChild>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-background/60 border border-border/60 text-xs cursor-help">
                      {val.emoji}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs">
                    <div className="text-xs">
                      <div className="font-semibold mb-0.5">{val.label}</div>
                      <div className="text-muted-foreground">{categoryDescriptions[key as keyof Platform["categories"]]}</div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              ))}
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-background/60 border border-border/60 text-[10px] text-muted-foreground cursor-help">
                    +8
                  </span>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-md">
                  <div className="text-xs space-y-1">
                    {Object.entries(categoryLabels).slice(8).map(([key, val]) => (
                      <div key={key} className="flex items-start gap-1.5">
                        <span>{val.emoji}</span>
                        <span><span className="font-medium">{val.label}:</span> <span className="text-muted-foreground">{categoryDescriptions[key as keyof Platform["categories"]]}</span></span>
                      </div>
                    ))}
                  </div>
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </div>

        {/* Platforms grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p, idx) => {
            const activeCats = Object.entries(p.categories).filter(([, v]) => v).map(([k]) => k as keyof Platform["categories"]);
            const allowedCount = (p.allowedEntities ?? []).length;
            const agentReq = p.agentInfo?.required;
            return (
              <motion.div
                key={`${p.name}-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3) }}
              >
                <Card
                  onClick={() => setSelectedPlatform(p)}
                  className="h-full bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 hover:bg-card/80 transition-all group flex flex-col cursor-pointer relative"
                >
                  {/* Click hint */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium bg-primary/15 text-primary border border-primary/30">
                      Подробнее <ChevronRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    {/* Header: flag + name + region + type */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-2xl shrink-0" aria-hidden>
                          {p.flag}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{p.name}</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {p.country}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(`https://${p.url}`, "_blank", "noopener,noreferrer");
                        }}
                        className="opacity-50 hover:opacity-100 hover:text-primary transition-all shrink-0"
                        aria-label={`Открыть ${p.url}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>

                    {/* URL */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`https://${p.url}`, "_blank", "noopener,noreferrer");
                      }}
                      className="block text-left text-xs font-mono text-primary/80 hover:text-primary truncate mb-3 w-full"
                    >
                      {p.url}
                    </button>

                    {/* Badges: region + type */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      <Badge
                        variant="outline"
                        className={cn("text-[10px] py-0.5", regionStyles[p.region])}
                      >
                        {p.region}
                      </Badge>
                      {p.auctionType && (
                        <Badge
                          variant="outline"
                          className={cn("text-[10px] py-0.5", auctionTypeStyles[p.auctionType])}
                        >
                          {p.auctionType}
                        </Badge>
                      )}
                    </div>

                    {/* Asset categories with tooltips */}
                    <TooltipProvider delayDuration={200}>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {activeCats.slice(0, 8).map((cat) => (
                          <Tooltip key={cat}>
                            <TooltipTrigger asChild>
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-background/60 border border-border/60 text-xs cursor-help hover:border-primary/40 transition-colors">
                                {categoryLabels[cat].emoji}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-xs">
                              <div className="text-xs">
                                <div className="font-semibold mb-0.5">{categoryLabels[cat].label}</div>
                                <div className="text-muted-foreground">{categoryDescriptions[cat]}</div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                        {activeCats.length > 8 && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="inline-flex items-center justify-center px-1.5 h-6 rounded bg-background/60 border border-border/60 text-[10px] text-muted-foreground cursor-help">
                                +{activeCats.length - 8}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-md">
                              <div className="text-xs space-y-0.5">
                                {activeCats.slice(8).map((cat) => (
                                  <div key={cat}>
                                    <span>{categoryLabels[cat].emoji}</span>{" "}
                                    <span className="font-medium">{categoryLabels[cat].label}</span>
                                  </div>
                                ))}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                    </TooltipProvider>

                    {/* Lots & discount — сетка 2×2 чтобы ничего не вылезало */}
                    <div className="grid grid-cols-2 gap-2 text-xs mt-auto">
                      {p.lots && (
                        <div className="rounded-md bg-background/40 p-2 col-span-2">
                          <div className="text-muted-foreground text-[10px] uppercase tracking-wider">Лотов</div>
                          <div className="text-foreground font-medium break-words leading-snug">{p.lots}</div>
                        </div>
                      )}
                      <div className="rounded-md bg-background/40 p-2">
                        <div className="text-muted-foreground text-[10px] uppercase tracking-wider">Скидка</div>
                        <div className="text-accent font-semibold">{p.discount}</div>
                      </div>
                      {p.auctionType && (
                        <div className="rounded-md bg-background/40 p-2">
                          <div className="text-muted-foreground text-[10px] uppercase tracking-wider">Тип торгов</div>
                          <div className="text-foreground text-[11px] font-medium leading-tight break-words">{p.auctionType}</div>
                        </div>
                      )}
                      <div className="rounded-md bg-background/40 p-2 col-span-2">
                        <div className="text-muted-foreground text-[10px] uppercase tracking-wider">Нерезидентам</div>
                        <div className="text-foreground text-[11px] leading-snug break-words">{p.nonResident}</div>
                      </div>
                    </div>

                    {/* Requirements block */}
                    {p.requirements && (
                      <div className="mt-3 pt-3 border-t border-border/40">
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                          <FileText className="w-3 h-3" />
                          Требования для участия
                        </div>
                        <div className="text-[11px] text-foreground/80 leading-snug flex items-start gap-1.5">
                          <Info className="w-3 h-3 mt-0.5 text-primary/60 shrink-0" />
                          <span>{p.requirements}</span>
                        </div>
                      </div>
                    )}

                    {/* Legal entities + agent summary */}
                    {(allowedCount > 0 || agentReq) && (
                      <div className="mt-3 pt-3 border-t border-border/40 space-y-2">
                        {allowedCount > 0 && (
                          <div>
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                              <Building2 className="w-3 h-3" />
                              Юр.лица для участия ({allowedCount})
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {(p.allowedEntities ?? []).map((id) => {
                                const entity = legalEntities.find((e) => e.id === id);
                                if (!entity) return null;
                                return (
                                  <span
                                    key={id}
                                    title={entity.name}
                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-background/60 border border-border/60"
                                  >
                                    <span aria-hidden>{entity.flag}</span>
                                    <span>{entity.shortName}</span>
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {agentReq && (
                          <div>
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                              <Users className="w-3 h-3" />
                              Местный агент
                            </div>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border",
                                agentReq === "Обязательно"
                                  ? "bg-red-500/10 text-red-300 border-red-500/30"
                                  : agentReq === "Рекомендуется"
                                    ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                                    : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
                              )}
                            >
                              {agentReq}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>Ничего не найдено. Попробуйте изменить запрос.</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSearch("");
                setRegion("Все");
                setAuctionType("Все");
              }}
            >
              Сбросить фильтры
            </Button>
          </div>
        )}

        {/* Sources footnote */}
        <div className="mt-10 pt-6 border-t border-border/40 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span className="font-medium">Источники данных:</span>
          </div>
          <p className="leading-relaxed">
            Данные собраны из открытых источников: правительственные порталы (USA.gov, GSA, Treasury, PMO Philippines, LED Thailand, DJKN Indonesia, MSTC India, FBR Pakistan), судебные системы (ZVG-Portal, BOE, e-leilões, e-licytacje, Taobao Judicial, JD Judicial, Bid-In Israel), таможенные аукционы (BOC Philippines, Mazad Aljomrok Qatar), коммерческие платформы (Copart, Pickles, USS, Troostwijk, Mazad, Ezdad, Qahtan, BAANKNET, eAuctionsIndia) и аналитические обзоры (Jones Day, Silk Legal, Vietnam Law Magazine, Bangkok Post). Дата актуализации: декабрь 2026.
          </p>
        </div>

        {/* Platform Dialog (расширенная информация при клике) */}
        <PlatformDialog
          platform={selectedPlatform}
          open={selectedPlatform !== null}
          onOpenChange={(o) => {
            if (!o) setSelectedPlatform(null);
          }}
        />

        {/* Module: Legal entities */}
        <LegalEntitiesModule />
      </div>
    </section>
  );
}

// ============================================================
// MODULE: Варианты юридических лиц
// ============================================================
function LegalEntitiesModule() {
  const [selectedEntity, setSelectedEntity] = useState<LegalEntity | null>(null);

  return (
    <div className="mt-16 pt-12 border-t border-border/60">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mb-8"
      >
        <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
          <Building2 className="w-3 h-3 mr-1.5" />
          ВАРИАНТЫ УЧАСТИЯ ЧЕРЕЗ ЮР.ЛИЦО
        </Badge>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          13 типов юридических лиц для участия в торгах
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          Для участия в международных аукционах дистрессовых активов можно использовать разные формы юр.лиц: от местной компании в стране покупки до классических оффшоров (Панама, Кайманы, BVI) и премиум-юрисдикций (ОАЭ, Кипр, Гонконг, Сингапур). Выбор зависит от страны актива, класса активов, налоговой стратегии и фазы развития фонда. <span className="text-primary font-medium">Нажмите на любую карточку, чтобы увидеть полное описание, все плюсы/минусы и лучшие сценарии.</span>
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {legalEntities.map((entity, idx) => (
          <motion.div
            key={entity.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
          >
            <Card
              onClick={() => setSelectedEntity(entity)}
              className="h-full bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 hover:bg-card/80 transition-all p-5 flex flex-col cursor-pointer relative group"
            >
              {/* Click hint */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium bg-primary/15 text-primary border border-primary/30">
                  Подробнее <ChevronRight className="w-2.5 h-2.5" />
                </span>
              </div>

              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl shrink-0" aria-hidden>{entity.flag}</span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm leading-tight">{entity.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{entity.jurisdiction}</div>
                </div>
              </div>

              {/* Полное описание без сокращения */}
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {entity.description}
              </p>

              {/* Quick metrics */}
              <div className="grid grid-cols-2 gap-2 text-[10px] mb-4 mt-auto">
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Налог прибыль</div>
                  <div className="font-semibold text-emerald-400 text-xs">{entity.taxRate}</div>
                </div>
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Налог выход</div>
                  <div className="font-semibold text-xs">{entity.exitTax}</div>
                </div>
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Регистрация</div>
                  <div className="font-semibold text-xs">{entity.setupCost}</div>
                </div>
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Срок</div>
                  <div className="font-semibold text-xs">{entity.setupTime}</div>
                </div>
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Приватность</div>
                  <div className={cn(
                    "font-semibold text-xs",
                    entity.privacy === "Высокая" ? "text-emerald-400" : entity.privacy === "Средняя" ? "text-amber-400" : "text-red-400",
                  )}>{entity.privacy}</div>
                </div>
                <div className="rounded-md bg-background/40 p-2">
                  <div className="text-muted-foreground uppercase tracking-wider">Банки</div>
                  <div className={cn(
                    "font-semibold text-xs",
                    entity.bankAcceptance === "Высокая" ? "text-emerald-400" : entity.bankAcceptance === "Средняя" ? "text-amber-400" : "text-red-400",
                  )}>{entity.bankAcceptance}</div>
                </div>
              </div>

              {/* Pros / Cons — полностью без сокращения */}
              <div className="space-y-2 pt-3 border-t border-border/40">
                <div>
                  <div className="text-[10px] text-emerald-400 uppercase tracking-wider mb-1">Плюсы</div>
                  <ul className="space-y-0.5">
                    {entity.pros.map((pro, i) => (
                      <li key={i} className="text-[11px] text-foreground/80 flex items-start gap-1 leading-snug">
                        <span className="text-emerald-400 shrink-0">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] text-red-400 uppercase tracking-wider mb-1">Минусы</div>
                  <ul className="space-y-0.5">
                    {entity.cons.map((con, i) => (
                      <li key={i} className="text-[11px] text-foreground/80 flex items-start gap-1 leading-snug">
                        <span className="text-red-400 shrink-0">−</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Best for — полностью без сокращения */}
              <div className="mt-3 pt-3 border-t border-border/40">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                  Лучше всего для
                </div>
                <div className="flex flex-wrap gap-1">
                  {entity.bestFor.map((b, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] bg-primary/10 text-primary border border-primary/30"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Dialog для расширенного просмотра юр.лица */}
      <LegalEntityDialog
        entity={selectedEntity}
        open={selectedEntity !== null}
        onOpenChange={(o) => {
          if (!o) setSelectedEntity(null);
        }}
      />

      {/* Agent types section */}
      <AgentTypesModule />
    </div>
  );
}

// ============================================================
// MODULE: Типы местных агентов
// ============================================================
function AgentTypesModule() {
  return (
    <div className="mt-12 pt-10 border-t border-border/60">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mb-8"
      >
        <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
          <Users className="w-3 h-3 mr-1.5" />
          МЕСТНЫЕ АГЕНТЫ И ПОСРЕДНИКИ
        </Badge>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          6 типов агентов — как искать и типовые условия
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          В большинстве стран участие нерезидента в торгах требует местного агента. Ниже — типы агентов, где их искать, какие условия типичны и сколько это стоит. Конкретный список для каждой платформы — откройте карточку платформы выше.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {agentTypeTemplates.map((agent, idx) => (
          <motion.div
            key={agent.type}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
          >
            <Card className="h-full bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 transition-colors p-5 flex flex-col">
              <h4 className="font-semibold text-sm mb-2">{agent.type}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {agent.description}
              </p>

              {/* Cost badge */}
              <div className="mb-3">
                <Badge variant="outline" className="text-[10px] border-accent/30 bg-accent/10 text-accent">
                  <HandCoins className="w-3 h-3 mr-1" />
                  {agent.costRange}
                </Badge>
              </div>

              {/* Where to find */}
              <div className="mb-3">
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                  <Search className="w-3 h-3" />
                  Где искать
                </div>
                <ul className="space-y-1">
                  {agent.whereToFind.slice(0, 3).map((w, i) => (
                    <li key={i} className="text-[11px] text-foreground/80 flex items-start gap-1.5">
                      <span className="text-primary/60 shrink-0">▸</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Typical terms */}
              <div className="mb-3 pt-3 border-t border-border/40">
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                  <HelpCircle className="w-3 h-3" />
                  Типовые условия
                </div>
                <p className="text-[11px] text-foreground/80 leading-relaxed">
                  {agent.typicalTerms}
                </p>
              </div>

              {/* What's included */}
              <div className="mt-auto pt-3 border-t border-border/40">
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                  <PackageCheck className="w-3 h-3" />
                  Что входит
                </div>
                <div className="flex flex-wrap gap-1">
                  {agent.includes.slice(0, 4).map((inc, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] bg-background/60 border border-border/60"
                    >
                      {inc}
                    </span>
                  ))}
                  {agent.includes.length > 4 && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] bg-primary/10 text-primary border border-primary/30">
                      +{agent.includes.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
