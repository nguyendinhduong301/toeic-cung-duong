"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MascotProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

export function Mascot({ className, size = 120, animate = true }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      className={cn(animate && "animate-float", className)}
      role="img"
      aria-label="Mascot Dương AI đeo tai nghe học TOEIC"
    >
      <defs>
        <linearGradient id="mascotBody" x1="20" y1="15" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
        <linearGradient id="mascotHP" x1="18" y1="40" x2="142" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="86" r="64" fill="hsl(var(--primary))" fillOpacity="0.12" />
      <path d="M28 84C28 50 51 24 80 24C109 24 132 50 132 84" stroke="url(#mascotHP)" strokeWidth="10" strokeLinecap="round" />
      <circle cx="80" cy="18" r="6" fill="#FDE047" />
      <rect x="34" y="42" width="92" height="92" rx="38" fill="url(#mascotBody)" />
      <ellipse cx="80" cy="112" rx="30" ry="19" fill="#FFFFFF" fillOpacity="0.22" />
      <rect x="46" y="60" width="68" height="40" rx="20" fill="#0F172A" />
      <ellipse cx="66" cy="78" rx="7" ry="8" fill="#FFFFFF" />
      <ellipse cx="94" cy="78" rx="7" ry="8" fill="#FFFFFF" />
      <circle cx="68" cy="76" r="3" fill="#38BDF8" />
      <circle cx="96" cy="76" r="3" fill="#38BDF8" />
      <path d="M73 90C76 94 84 94 87 90" stroke="#FDE047" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="56" cy="87" r="4" fill="#F472B6" fillOpacity="0.55" />
      <circle cx="104" cy="87" r="4" fill="#F472B6" fillOpacity="0.55" />
      <rect x="20" y="71" width="18" height="32" rx="9" fill="url(#mascotHP)" />
      <rect x="122" y="71" width="18" height="32" rx="9" fill="url(#mascotHP)" />
      <rect x="26" y="79" width="5" height="16" rx="2.5" fill="#E0F2FE" />
      <rect x="129" y="79" width="5" height="16" rx="2.5" fill="#E0F2FE" />
    </svg>
  );
}
