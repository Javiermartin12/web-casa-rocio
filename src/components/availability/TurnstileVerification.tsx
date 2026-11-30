"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

/**
 * Verificación antispam en la etapa de confirmación de la consulta.
 * Cloudflare Turnstile: renderizado explícito, sin librerías extra.
 * La comprobación definitiva del token se hace en /api/consultas.
 */

type TurnstileAPI = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "light";
      size: "flexible";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string | undefined;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileAPI;
  }
}

type Props = {
  siteKey: string;
  onTokenChange: (token: string) => void;
};

export default function TurnstileVerification({
  siteKey,
  onTokenChange,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    const turnstile = window.turnstile;
    const container = containerRef.current;
    if (!scriptReady || !siteKey || !turnstile || !container) return;

    const widgetId = turnstile.render(container, {
      sitekey: siteKey,
      theme: "light",
      size: "flexible",
      callback: (token) => onTokenChange(token),
      "expired-callback": () => onTokenChange(""),
      "error-callback": () => onTokenChange(""),
    });

    return () => {
      if (widgetId) turnstile.remove(widgetId);
    };
  }, [scriptReady, siteKey, onTokenChange]);

  return (
    <div className="min-w-0">
      <div ref={containerRef} className="max-w-full" />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
    </div>
  );
}
