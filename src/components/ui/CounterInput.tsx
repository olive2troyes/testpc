import React from "react";
import { Minus, Plus } from "lucide-react";

interface CounterInputProps {
  label: string;
  subLabel?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  disabled?: boolean; // <--- AJOUTÉ
}

export const CounterInput = ({
  label,
  subLabel,
  value,
  min = 0,
  max = 100,
  onChange,
  disabled = false, // <--- AJOUTÉ
}: CounterInputProps) => {
  const handleDecrement = () => {
    if (!disabled && value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (!disabled && value < max) onChange(value + 1);
  };

  return (
    <div
      className={`flex items-center justify-between p-3 bg-slate-950/50 rounded-xl border border-white/5 ${
        disabled ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <div>
        <div className="text-xs font-bold text-slate-300 uppercase">
          {label}
        </div>
        {subLabel && (
          <div className="text-[10px] text-slate-500">{subLabel}</div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrement}
          disabled={disabled || value <= min}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-8 text-center font-mono font-bold text-white text-lg">
          {value > 0 ? `+${value}` : value}
        </span>

        <button
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
