"use client";

import { motion } from "framer-motion";
import { Lightbulb, Bot, Video, Share2, Mail, RefreshCw, Plane, CreditCard, ArrowRight, Zap, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ideas } from "@/lib/fund-data";

const blocks = [
  {
    key: "workflow" as const,
    title: "Workflow бота",
    icon: Bot,
    description: "Полный цикл работы бот-системы: от поиска актива до продажи.",
    accent: "border-primary/40 from-primary/10 to-transparent",
  },
  {
    key: "assets" as const,
    title: "Классы активов",
    icon: Plane,
    description: "Что перепродавать — от недвижимости до самолётов и кораблей.",
    accent: "border-amber-500/40 from-amber-500/10 to-transparent",
  },
  {
    key: "marketing" as const,
    title: "Маркетинг и контент",
    icon: Video,
    description: "Мультиплатформенный контент-стратегия для охвата аудитории.",
    accent: "border-emerald-500/40 from-emerald-500/10 to-transparent",
  },
  {
    key: "finance" as const,
    title: "Финансы и outreach",
    icon: CreditCard,
    description: "Кредитование под активы и привлечение средств через outreach.",
    accent: "border-violet-500/40 from-violet-500/10 to-transparent",
  },
  {
    key: "automation" as const,
    title: "Автоматизация контента",
    icon: Zap,
    description: "AI-генерация и автопостинг контента для соцсетей по активам.",
    accent: "border-cyan-500/40 from-cyan-500/10 to-transparent",
  },
];

const platforms = ["Instagram", "Facebook", "ВКонтакте", "YouTube Shorts", "Pinterest"];

export function Ideas() {
  return (
    <section id="ideas" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <Badge variant="outline" className="mb-3 border-primary/40 text-primary">
            <Lightbulb className="w-3 h-3 mr-1.5" />
            ИДЕИ И КОНЦЕПЦИИ
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Бот-система для дистрессовых активов
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Концепция автоматизированной системы: бот находит и анализирует активы, генерирует мультиязычный контент, публикует в социальных сетях, собирает лиды и привлекает покупателей до завершения флиппа.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blocks.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={b.key === "automation" ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <Card className={`h-full bg-gradient-to-br ${b.accent} border backdrop-blur-sm p-6`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-background/60 border border-border flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p className="text-xs text-muted-foreground">{b.description}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {ideas[b.key].map((idea, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-lg bg-background/40 hover:bg-background/60 transition-colors"
                      >
                        <div className="shrink-0 mt-0.5">
                          {b.key === "workflow" ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 border border-primary/40 text-[10px] font-bold text-primary">
                              {i + 1}
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary/60 border border-border text-[10px]">
                              <ArrowRight className="w-3 h-3 text-muted-foreground" />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-primary font-medium uppercase tracking-wider mb-0.5">
                            {idea.category}
                          </div>
                          <div className="text-sm text-foreground leading-snug">{idea.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Social platforms strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <Card className="bg-card/60 backdrop-blur-sm border-border/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-semibold text-sm">Социальные платформы</div>
                  <div className="text-xs text-muted-foreground">Каналы распространения контента</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-background/60 hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border/60 grid sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium mb-1">Цикл флиппа</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    Актив продаётся заранее — ещё до завершения улучшения. Бот начинает продвижение с первого дня.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium mb-1">Email outreach</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    При найденных активах бот пишет email продавцам и дистрессовым собственникам напрямую.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Bot className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium mb-1">Мультиязычность</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    Боты под каждую страну/язык: Испания, Франция и другие целевые рынки.
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
