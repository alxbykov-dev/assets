"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Globe2, ShieldCheck, Calendar, GitBranch, Clock, Download } from "lucide-react";
import { stats } from "@/lib/fund-data";
import { VERSION, VERSION_HISTORY } from "@/lib/version";

const links = [
  { href: "#hero", label: "Главная" },
  { href: "#roadmap", label: "Дорожная карта" },
  { href: "#platforms", label: "Платформы" },
  { href: "#ratings", label: "Рейтинг стран" },
  { href: "#offshore", label: "Оффшорная стратегия" },
];

const alxbykovProjects = [
  { url: "https://msktoshz.alxbykov.ru/", icon: "🇨🇳", label: "МСК - Шэньчжэнь", title: "Москва ↔ Шэньчжэнь — гайд по переезду", current: false },
  { url: "https://msktogzh.alxbykov.ru/", icon: "🇨🇳", label: "МСК - Гуанчжоу", title: "Москва ↔ Гуанчжоу — гайд по переезду", current: false },
  { url: "https://msktodxb.alxbykov.ru/", icon: "🇦🇪", label: "МСК - Дубай", title: "Москва ↔ Дубай — гайд по переезду", current: false },
  { url: "https://msktovnm.alxbykov.ru/", icon: "🇻🇳", label: "МСК - Вьетнам", title: "Москва ↔ Вьетнам — гайд по переезду (Ханой, Хошимин, Дананг)", current: false },
  { url: "https://msktotur.alxbykov.ru/", icon: "🇹🇷", label: "МСК - Турция", title: "Москва ↔ Турция — гайд по переезду", current: false },
  { url: "https://msktophl.alxbykov.ru/", icon: "🇵🇭", label: "МСК - Филиппины", title: "Москва ↔ Филиппины — гайд по переезду", current: false },
  { url: "https://msktomex.alxbykov.ru/", icon: "🇲🇽", label: "МСК - Мексика", title: "Москва ↔ Мексика — гайд по переезду", current: false },
  { url: "https://lka.alxbykov.ru/", icon: "🇱🇰", label: "МСК — Коломбо", title: "Москва ↔ Коломбо (Шри-Ланка) — гайд по переезду", current: false },
  { url: "https://assets.alxbykov.ru/", icon: "💰", label: "Продажа Активов", title: "DAF International — фонд дистрессовых активов", current: true },
  { url: "https://company.alxbykov.ru/", icon: "🏭", label: "Компания Китай", title: "Компания Китай — бизнес с Китаем", current: false },
  { url: "https://autoexport.alxbykov.ru/", icon: "🚗", label: "Авто из Китая", title: "Авто из Китая — вывоз автомобилей", current: false },
  { url: "https://specteh.alxbykov.ru/", icon: "🚜", label: "Спецтехника из Китая", title: "Спецтехника из Китая — экспорт бульдозеров и экскаваторов", current: false },
  { url: "https://angarstroi.alxbykov.ru/", icon: "🏗️", label: "Ангарстрой", title: "Ангарстрой — строительство ангаров", current: false },
  { url: "https://flat.alxbykov.ru/", icon: "🏢", label: "Аренда Кв Шэньчжэнь", title: "Аренда квартир в Шэньчжэне", current: false },
  { url: "https://globalbuild.alxbykov.ru/", icon: "🌉", label: "Мегапроекты мира", title: "Мегапроекты мира — крупномасштабные строительные проекты", current: false },
  { url: "https://dashboard.alxbykov.ru/", icon: "📊", label: "Дашборды для Бизнеса", title: "Дашборды для бизнеса — аналитика и отчётность", current: false },
  { url: "https://autohelp.alxbykov.ru/", icon: "⚙️", label: "Автоматизация Бизнеса", title: "Автоматизация Бизнеса — решения для автоматизации", current: false },
];

export function Footer() {
  const [latestUrl, setLatestUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/download/latest")
      .then((res) => res.json())
      .then((data) => {
        if (data.downloadUrl) setLatestUrl(data.downloadUrl);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="mt-auto border-t border-border/60 bg-card/40 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/40 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-sm">DAF International</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  Distressed Assets Fund
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-4">
              Международный инвестиционный фонд дистрессовых активов. Стратегия 2025–2028+: от пилотных сделок $5K до мультистранового фонда $1M+ с IRR 20–35%.
            </p>
            <div className="text-xs text-muted-foreground space-y-1">
              <div>Агрегированные источники — см. блок «Источники данных» в секции Платформы</div>
              <div>Дата сбора данных: июль 2026</div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
              Навигация
            </div>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
              Правовая информация
            </div>
            <ul className="space-y-2 mb-4">
              <li><a href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Политика конфиденциальности</a></li>
              <li><a href="/cookies" className="text-sm text-muted-foreground hover:text-primary transition-colors">Политика cookies</a></li>
              <li><a href="/disclaimer" className="text-sm text-muted-foreground hover:text-primary transition-colors">Дисклеймер</a></li>
            </ul>
            <div className="pt-3 border-t border-border/40">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Все данные взяты из агрегированных открытых источников и отражают оценку на момент сбора. Цены и индексы могут отличаться от реальных.
              </p>
            </div>
          </div>
        </div>

        {/* Семейство проектов alxbykov.ru */}
        <div className="mt-10 pt-6 border-t border-border/60">
          <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
            Семейство проектов alxbykov.ru
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {alxbykovProjects.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                title={p.title}
                aria-current={p.current ? "page" : undefined}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs transition-colors ${
                  p.current
                    ? "border-primary/60 bg-primary/10 text-primary cursor-default"
                    : "border-border/60 bg-background/40 text-muted-foreground hover:border-primary/40 hover:bg-background/60 hover:text-primary"
                }`}
              >
                <span className="text-base leading-none">{p.icon}</span>
                <span className="truncate">{p.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Version strip */}
        <div className="mt-10 pt-6 border-t border-border/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {latestUrl ? (
                <a
                  href={latestUrl}
                  download
                  title="Скачать последнюю версию (резервная копия)"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 hover:border-primary/50 transition-colors"
                >
                  <Download className="w-3 h-3" />
                  {VERSION.version}
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-primary/15 text-primary border border-primary/30">
                  <GitBranch className="w-3 h-3" />
                  {VERSION.version}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                Обновлено: <span className="font-mono">{VERSION.updatedAt}</span>
              </span>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">
                История версий: {VERSION_HISTORY.length}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              © 2025–2026 DAF International · assets.alxbykov.ru
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
