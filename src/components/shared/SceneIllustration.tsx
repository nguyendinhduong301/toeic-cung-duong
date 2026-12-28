"use client";

import React from "react";
import type { ToeicQuestion } from "@/data/toeic-questions";

export function SceneIllustration({
  sceneKey,
}: {
  sceneKey: NonNullable<ToeicQuestion["sceneKey"]>;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-slate-100 to-indigo-50 dark:from-slate-900 dark:to-indigo-950 p-3">
      <svg viewBox="0 0 420 200" className="w-full h-44" role="img" aria-label={`Minh họa cảnh ${sceneKey}`}>
        {sceneKey === "office-meeting" && (
          <>
            <rect width="420" height="200" rx="16" fill="#EEF2FF" />
            <rect x="110" y="24" width="200" height="96" rx="8" fill="#FFFFFF" stroke="#6366F1" strokeWidth="4" />
            <line x1="134" y1="54" x2="220" y2="54" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />
            <polyline points="134,98 175,78 215,88 265,58" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            <circle cx="84" cy="116" r="18" fill="#4F46E5" />
            <rect x="64" y="138" width="40" height="46" rx="14" fill="#6366F1" />
            <circle cx="336" cy="116" r="18" fill="#0EA5E9" />
            <rect x="316" y="138" width="40" height="46" rx="14" fill="#38BDF8" />
          </>
        )}
        {sceneKey === "cafe-laptop" && (
          <>
            <rect width="420" height="200" rx="16" fill="#FEF3C7" />
            <rect x="30" y="130" width="360" height="18" rx="6" fill="#92400E" />
            <rect x="130" y="66" width="130" height="62" rx="6" fill="#1E293B" />
            <rect x="138" y="74" width="114" height="46" rx="3" fill="#38BDF8" opacity="0.6" />
            <polygon points="116,130 274,130 262,126 128,126" fill="#475569" />
            <rect x="300" y="96" width="34" height="34" rx="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
            <path d="M334 104 C346 104 346 122 334 122" fill="none" stroke="#B45309" strokeWidth="3" />
            <circle cx="200" cy="40" r="14" fill="#F59E0B" opacity="0.7" />
          </>
        )}
        {sceneKey === "warehouse-boxes" && (
          <>
            <rect width="420" height="200" rx="16" fill="#F1F5F9" />
            <rect x="44" y="28" width="140" height="150" fill="none" stroke="#334155" strokeWidth="6" />
            <line x1="44" y1="78" x2="184" y2="78" stroke="#334155" strokeWidth="5" />
            <line x1="44" y1="128" x2="184" y2="128" stroke="#334155" strokeWidth="5" />
            <rect x="58" y="42" width="46" height="34" rx="3" fill="#D97706" />
            <rect x="116" y="46" width="52" height="30" rx="3" fill="#B45309" />
            <rect x="64" y="90" width="98" height="36" rx="3" fill="#F59E0B" />
            <rect x="236" y="28" width="140" height="150" fill="none" stroke="#334155" strokeWidth="6" />
            <line x1="236" y1="100" x2="376" y2="100" stroke="#334155" strokeWidth="5" />
            <rect x="256" y="54" width="60" height="44" rx="3" fill="#D97706" />
            <rect x="252" y="122" width="106" height="52" rx="3" fill="#B45309" />
          </>
        )}
        {sceneKey === "airport-gate" && (
          <>
            <rect width="420" height="200" rx="16" fill="#E0F2FE" />
            <rect x="0" y="138" width="420" height="62" fill="#CBD5E1" />
            <rect x="26" y="22" width="120" height="46" rx="8" fill="#0F172A" />
            <text x="42" y="50" fill="#38BDF8" fontSize="16" fontWeight="bold">GATE 7</text>
            <path d="M180 112 L340 86 L360 94 L290 116 L180 124 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
            <polygon points="240,104 284,74 300,78 270,106" fill="#0284C7" />
            <circle cx="322" cy="128" r="7" fill="#334155" />
            <circle cx="212" cy="130" r="7" fill="#334155" />
          </>
        )}
        {sceneKey === "hotel-desk" && (
          <>
            <rect width="420" height="200" rx="16" fill="#F5F3FF" />
            <rect x="70" y="102" width="280" height="72" rx="10" fill="#6D28D9" />
            <rect x="64" y="96" width="292" height="14" rx="6" fill="#A78BFA" />
            <circle cx="210" cy="64" r="16" fill="#312E81" />
            <rect x="190" y="82" width="40" height="16" rx="6" fill="#4C1D95" />
            <rect x="30" y="122" width="38" height="54" rx="6" fill="#0EA5E9" />
            <rect x="42" y="104" width="14" height="18" fill="none" stroke="#0369A1" strokeWidth="3" />
          </>
        )}
        {sceneKey === "park-walk" && (
          <>
            <rect width="420" height="200" rx="16" fill="#DCFCE7" />
            <path d="M170 200 C180 120 220 90 230 0 L265 0 C255 90 245 120 270 200 Z" fill="#E2E8F0" />
            <circle cx="95" cy="84" r="38" fill="#22C55E" />
            <rect x="89" y="116" width="12" height="44" fill="#78350F" />
            <circle cx="330" cy="76" r="44" fill="#16A34A" />
            <rect x="324" y="116" width="12" height="48" fill="#78350F" />
          </>
        )}
      </svg>
    </div>
  );
}
