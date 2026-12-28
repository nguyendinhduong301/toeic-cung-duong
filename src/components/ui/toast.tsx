"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: string;
  title: string;
  type: ToastType;
}

const ToastContext = createContext<{
  toast: (title: string, type?: ToastType) => void;
}>({ toast: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((title: string, type: ToastType = "success") => {
    const id = `${Date.now()}_${Math.random()}`;
    setItems((prev) => [...prev.slice(-3), { id, title, type }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }, 3400);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 z-[80] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-3 sm:px-0"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "pointer-events-auto flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-xl transition-all",
              item.type === "success" && "bg-card/95 border-success/40 text-foreground",
              item.type === "error" && "bg-card/95 border-destructive/40 text-foreground",
              item.type === "info" && "bg-card/95 border-primary/30 text-foreground"
            )}
          >
            {item.type === "success" && <CheckCircle2 className="h-4 w-4 text-success shrink-0" />}
            {item.type === "error" && <AlertCircle className="h-4 w-4 text-destructive shrink-0" />}
            {item.type === "info" && <Info className="h-4 w-4 text-primary shrink-0" />}
            <span className="flex-1">{item.title}</span>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Đóng thông báo"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
