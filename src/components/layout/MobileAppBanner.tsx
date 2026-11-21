"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Star } from "lucide-react";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.labmatrix.market";
const DISMISS_KEY = "labmatrix_app_banner_dismissed_until";
const DISMISS_DAYS = 14;

export default function MobileAppBanner() {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setMounted(true);
    try {
      const dismissedUntil = localStorage.getItem(DISMISS_KEY);
      if (dismissedUntil && Number(dismissedUntil) > Date.now()) {
        setDismissed(true);
      } else {
        // Show on mobile screens (< 1024px) or mobile devices
        const isMobileScreen = window.innerWidth < 1024;
        const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
        if (isMobileScreen || isMobileDevice) {
          setDismissed(false);
        }
      }
    } catch {
      // LocalStorage unavailable (private browsing)
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      const expiry = Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000;
      localStorage.setItem(DISMISS_KEY, String(expiry));
    } catch {}
  };

  if (!mounted || dismissed) return null;

  return (
    <aside
      aria-label="Mobile app download banner"
      className="bg-slate-950 text-white border-b border-slate-800/80 px-3 py-2 text-xs relative z-50 flex items-center justify-between gap-2 shadow-xs"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 -ml-1 text-slate-400 hover:text-white rounded-md transition-colors"
          aria-label="Close app banner"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex-shrink-0 flex items-center justify-center shadow-xs overflow-hidden">
          <Image
            src="/icon.png"
            alt="Labmatrix App Icon"
            width={32}
            height={32}
            className="w-full h-full object-contain rounded-md"
          />
        </div>

        <div className="min-w-0">
          <p className="font-bold text-white text-xs truncate leading-tight">
            Labmatrix India App
          </p>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-300 leading-tight">
            <span className="text-brand-gold font-semibold flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-current text-brand-gold" /> Free
            </span>
            <span>•</span>
            <span className="truncate">Instant Deal &amp; Quote Alerts</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-gold hover:bg-brand-gold-300 text-brand-blue font-bold text-xs transition-all shadow-xs"
        >
          <span>Install</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </aside>
  );
}
