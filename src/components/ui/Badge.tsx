// src/components/ui/Badge.tsx
import React from "react";
import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}

const VARIANTS = {
  default: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  success: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  danger: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  neutral: "bg-slate-700/50 text-slate-400 border-slate-600/50",
};

export const Badge = ({
  children,
  variant = "default",
  className,
}: BadgeProps) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border",
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
