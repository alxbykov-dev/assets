"use client";

import { useEffect } from "react";

/**
 * Регистрирует Service Worker для PWA.
 * Только в production — в dev SW мешает hot-reload.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator) ||
      process.env.NODE_ENV !== "production"
    ) {
      return;
    }

    const register = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        // Проверяем обновления
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // Новая версия доступна — можно показать уведомление
              console.info("[PWA] Доступна новая версия сайта. Перезагрузите страницу.");
            }
          });
        });

        console.info("[PWA] Service Worker зарегистрирован:", registration.scope);
      } catch (err) {
        console.warn("[PWA] Не удалось зарегистрировать Service Worker:", err);
      }
    };

    // Регистрируем после загрузки страницы
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register);
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
}
