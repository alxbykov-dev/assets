"use client";

import { motion } from "framer-motion";
import { Rocket, TrendingUp, Building, Layers, Globe, Calendar, DollarSign, Target, AlertTriangle } from "lucide-react";
import { roadmap } from "@/lib/fund-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const phaseIcons = [Rocket, TrendingUp, Building, Layers];

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
            <Rocket className="w-3 h-3 mr-1.5" />
            ДОРОЖНАЯ КАРТА
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            4 фазы развития фонда
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Стратегия: <span className="text-foreground font-medium">покупка → улучшение → продажа по рынку</span>. От первых пилотных сделок $5K с ROI 30–70% до мультистранового фонда $1M+ с IRR 20–35%.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-5">
          {roadmap.map((phase, idx) => {
            const Icon = phaseIcons[idx];
            const accent =
              idx === 0
                ? "border-primary/40 from-primary/10 to-transparent"
                : idx === 1
                  ? "border-amber-500/40 from-amber-500/10 to-transparent"
                  : idx === 2
                    ? "border-blue-500/40 from-blue-500/10 to-transparent"
                    : "border-accent/40 from-accent/10 to-transparent";

            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Connector line on lg */}
                {idx < roadmap.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[calc(100%-12px)] w-6 h-px bg-gradient-to-r from-border to-transparent z-0" />
                )}

                <Card className={`h-full bg-gradient-to-br ${accent} border ${accent.split(" ")[0]} backdrop-blur-sm overflow-hidden`}>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-background/60 border border-border flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-semibold text-base leading-tight mb-1">{phase.phase}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                      <Calendar className="w-3 h-3" />
                      {phase.horizon}
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-4">
                      {phase.actions}
                    </p>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-start gap-2">
                        <Globe className="w-3.5 h-3.5 text-primary/70 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-muted-foreground">Страны</div>
                          <div className="text-foreground font-medium">{phase.countries}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Layers className="w-3.5 h-3.5 text-primary/70 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-muted-foreground">Активы</div>
                          <div className="text-foreground font-medium">{phase.assetTypes}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <DollarSign className="w-3.5 h-3.5 text-accent/80 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-muted-foreground">Бюджет</div>
                          <div className="text-foreground font-medium">{phase.budget}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Target className="w-3.5 h-3.5 text-accent/80 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-muted-foreground">Цель дохода</div>
                          <div className="text-foreground font-medium">{phase.roi}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 pt-2 border-t border-border/40">
                        <AlertTriangle className="w-3.5 h-3.5 text-destructive/70 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-muted-foreground">Риски</div>
                          <div className="text-foreground/80">{phase.risks}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
