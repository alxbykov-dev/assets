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
  Building2,
  TrendingUp,
  Calendar,
  Eye,
  Banknote,
  Check,
  X,
  Target,
  Globe2,
} from "lucide-react";
import type { LegalEntity } from "@/lib/fund-data";
import { cn } from "@/lib/utils";

interface LegalEntityDialogProps {
  entity: LegalEntity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function ratingColor(value: "Высокая" | "Средняя" | "Низкая" | "—") {
  if (value === "Высокая") return "text-emerald-400";
  if (value === "Средняя") return "text-amber-400";
  if (value === "Низкая") return "text-red-400";
  return "text-muted-foreground";
}

export function LegalEntityDialog({ entity, open, onOpenChange }: LegalEntityDialogProps) {
  if (!entity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto scroll-thin bg-card/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <span className="text-4xl shrink-0" aria-hidden>{entity.flag}</span>
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-xl sm:text-2xl">{entity.name}</DialogTitle>
              <DialogDescription className="text-sm">
                {entity.jurisdiction}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          {/* Quick badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-[11px] border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
              <TrendingUp className="w-3 h-3 mr-1" />
              Налог: {entity.taxRate}
            </Badge>
            <Badge variant="outline" className="text-[11px] border-primary/30 bg-primary/10 text-primary">
              <Banknote className="w-3 h-3 mr-1" />
              Выход: {entity.exitTax}
            </Badge>
            <Badge variant="outline" className="text-[11px] border-accent/30 bg-accent/10 text-accent">
              <Calendar className="w-3 h-3 mr-1" />
              Регистрация: {entity.setupTime}
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              <Banknote className="w-3 h-3 mr-1" />
              {entity.setupCost}
            </Badge>
          </div>

          {/* Full description */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Описание</h3>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{entity.description}</p>
          </div>

          {/* Quick metrics grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Налог прибыль</div>
              <div className="text-sm font-semibold text-emerald-400 mt-1">{entity.taxRate}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Налог выход</div>
              <div className="text-sm font-semibold mt-1">{entity.exitTax}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Регистрация</div>
              <div className="text-sm font-semibold mt-1">{entity.setupCost}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Срок</div>
              <div className="text-sm font-semibold mt-1">{entity.setupTime}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                <Eye className="w-3 h-3" />
                Приватность
              </div>
              <div className={cn("text-sm font-semibold mt-1", ratingColor(entity.privacy))}>{entity.privacy}</div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/40 p-3">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                <Banknote className="w-3 h-3" />
                Приём банками
              </div>
              <div className={cn("text-sm font-semibold mt-1", ratingColor(entity.bankAcceptance))}>{entity.bankAcceptance}</div>
            </div>
          </div>

          <Separator />

          {/* Pros */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold">Плюсы</h3>
            </div>
            <ul className="space-y-1.5">
              {entity.pros.map((pro, i) => (
                <li key={i} className="text-sm text-foreground/90 leading-relaxed flex items-start gap-2">
                  <span className="text-emerald-400 shrink-0 mt-0.5">+</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <X className="w-4 h-4 text-red-400" />
              <h3 className="text-sm font-semibold">Минусы</h3>
            </div>
            <ul className="space-y-1.5">
              {entity.cons.map((con, i) => (
                <li key={i} className="text-sm text-foreground/90 leading-relaxed flex items-start gap-2">
                  <span className="text-red-400 shrink-0 mt-0.5">−</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          {/* Best for */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Лучше всего подходит для</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {entity.bestFor.map((b, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2.5 py-1 rounded-md text-xs bg-primary/10 text-primary border border-primary/30"
                >
                  <Globe2 className="w-3 h-3 mr-1.5" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          <Separator />

          {/* Footer note */}
          <p className="text-[10px] text-muted-foreground">
            Данные актуальны на декабрь 2026. Перед регистрацией консультируйтесь с местным юристом — законодательство меняется.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
