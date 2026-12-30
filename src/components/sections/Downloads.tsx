"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, FileArchive, Database, HardDrive, Calendar, RefreshCw, AlertCircle, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { VERSION } from "@/lib/version";

interface FileInfo {
  name: string;
  path: string;
  size: number;
  sizeFormatted: string;
  modified: string;
  type: "complete" | "backup" | "other";
  description: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function typeIcon(type: FileInfo["type"]) {
  if (type === "complete") return FileArchive;
  if (type === "backup") return Database;
  return HardDrive;
}

function typeBadge(type: FileInfo["type"]) {
  if (type === "complete")
    return "border-primary/40 bg-primary/10 text-primary";
  if (type === "backup")
    return "border-accent/40 bg-accent/10 text-accent";
  return "border-border bg-muted text-muted-foreground";
}

function typeLabel(type: FileInfo["type"]) {
  if (type === "complete") return "Единый архив";
  if (type === "backup") return "Резервная копия";
  return "Файл";
}

export function Downloads() {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/download/list");
      if (!res.ok) throw new Error("Не удалось получить список файлов");
      const data = await res.json();
      setFiles(data.files ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Неизвестная ошибка");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const completeArchive = files.find((f) => f.type === "complete");
  const backups = files.filter((f) => f.type === "backup");

  return (
    <section id="downloads" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Refresh button */}
        <div className="flex items-center gap-3 mb-6">
          <Button variant="ghost" size="sm" onClick={loadFiles} disabled={loading}>
            <RefreshCw className={cn("w-4 h-4 mr-2", loading && "animate-spin")} />
            Обновить список
          </Button>
        </div>

        {error && (
          <Card className="bg-destructive/10 border-destructive/40 p-4 mb-6">
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          </Card>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-card/60 border-border/70 p-5 animate-pulse">
                <div className="h-6 bg-muted rounded mb-3 w-2/3" />
                <div className="h-4 bg-muted rounded mb-2 w-full" />
                <div className="h-4 bg-muted rounded mb-4 w-1/2" />
                <div className="h-9 bg-muted rounded w-1/3" />
              </Card>
            ))}
          </div>
        )}

        {/* Three cards: единый архив + 2 последние резервные копии */}
        {!loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Карточка 1: Единый архив (всё в одном) */}
            {completeArchive && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
              >
                <Card className="h-full bg-gradient-to-br from-primary/10 via-accent/5 to-transparent border-primary/40 hover:border-primary/60 transition-colors p-5 flex flex-col">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0">
                      <FileArchive className="w-6 h-6 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="text-[10px] text-muted-foreground">Единый архив</span>
                        <Badge variant="outline" className="text-[9px] font-mono font-semibold border-primary/40 bg-primary/15 text-primary py-0">
                          {VERSION.version}
                        </Badge>
                      </div>
                      <div className="font-semibold text-sm">Всё в одном</div>
                      <div className="text-[10px] text-accent font-semibold mt-0.5">{completeArchive.sizeFormatted}</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug mb-3 flex-1">
                    Исходники, чат-сессия, последние 3 бэкапа, скрипты, README.
                  </p>
                  <div className="text-[10px] text-muted-foreground mb-3">
                    {formatDate(completeArchive.modified)}
                  </div>
                  <a
                    href={`/api/download?file=${encodeURIComponent(completeArchive.path)}`}
                    download
                    className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Скачать ({completeArchive.sizeFormatted})
                  </a>
                </Card>
              </motion.div>
            )}

            {/* Карточки 2 и 3: последние 2 резервные копии */}
            {backups.slice(0, 2).map((file, idx) => {
              const Icon = typeIcon(file.type);
              const fileVersion = file.name.match(/_v([\d.]+)_/)?.[1] ?? "";
              return (
                <motion.div
                  key={file.path}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min((idx + 1) * 0.05, 0.3) }}
                >
                  <Card className="h-full bg-card/60 backdrop-blur-sm border-border/70 hover:border-primary/40 transition-colors p-5 flex flex-col">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="text-[10px] text-muted-foreground">Резервная копия</span>
                          {fileVersion && (
                            <Badge variant="outline" className="text-[9px] font-mono font-semibold border-accent/40 bg-accent/10 text-accent py-0">
                              v{fileVersion}
                            </Badge>
                          )}
                        </div>
                        <div className="font-semibold text-sm">Исходники сайта</div>
                        <div className="text-[10px] text-accent font-semibold mt-0.5">{file.sizeFormatted}</div>
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug mb-3 flex-1">
                      {file.description}
                    </p>
                    <div className="text-[10px] text-muted-foreground mb-3">
                      {formatDate(file.modified)}
                    </div>
                    <a
                      href={`/api/download?file=${encodeURIComponent(file.path)}`}
                      download
                      className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-border bg-background/60 hover:bg-secondary hover:border-primary/40 text-xs font-medium transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Скачать
                    </a>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && files.length === 0 && (
          <Card className="bg-card/60 border-border/70 p-12 text-center">
            <FileArchive className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-muted-foreground">Файлы не найдены</p>
          </Card>
        )}
      </div>
    </section>
  );
}
