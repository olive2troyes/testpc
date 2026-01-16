import React from "react";

interface RangeInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean; // <--- AJOUTÉ
}

export const RangeInput = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
  disabled = false, // <--- AJOUTÉ
}: RangeInputProps) => {
  return (
    <div
      className={`space-y-3 ${
        disabled ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <div className="flex justify-between items-end">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {label}
        </label>
        <span className="font-mono text-lg font-bold text-white">
          {value.toLocaleString()} {unit}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        disabled={disabled} // <--- AJOUTÉ
        className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
      />

      <div className="flex justify-between text-[10px] text-slate-600 font-mono">
        <span>
          {min.toLocaleString()} {unit}
        </span>
        <span>
          {max.toLocaleString()} {unit}
        </span>
      </div>
    </div>
  );
};
