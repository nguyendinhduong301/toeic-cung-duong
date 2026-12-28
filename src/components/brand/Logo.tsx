"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative h-9 w-9 shrink-0 rounded-xl overflow-hidden shadow-glow">
        <svg viewBox="0 0 64 64" fill="none" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="duongLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="18" fill="url(#duongLogoGrad)" />
          <path d="M18 19h14c8.284 0 15 5.82 15 13s-6.716 13-15 13H18V19Z" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" />
          <path d="M26 27h6c3.314 0 6 2.239 6 5s-2.686 5-6 5h-6V27Z" fill="#FFFFFF" />
          <circle cx="48" cy="18" r="5" fill="#FDE047" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight min-w-0">
          <div className="font-heading font-extrabold text-sm tracking-tight text-foreground truncate">
            Dương Đây Rồi<span className="text-primary">!</span>
          </div>
          <div className="text-[10px] font-medium text-muted-foreground tracking-wide truncate">
            TOEIC with Duong
          </div>
        </div>
      )}
    </div>
  );
}
