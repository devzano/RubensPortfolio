"use client";

import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type ProjectVersionSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  wrapperClassName?: string;
};

export default function ProjectVersionSelect({
  children,
  className = "",
  wrapperClassName = "",
  ...props
}: ProjectVersionSelectProps) {
  return (
    <div className={`relative w-fit ${wrapperClassName}`}>
      <select
        {...props}
        className={`appearance-none rounded-2xl border border-white/10 bg-black/40 py-2 pl-4 pr-11 text-sm font-semibold text-white outline-none transition hover:border-white/20 focus:border-(--accent) ${className}`}
      >
        {children}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-slate-300"
      />
    </div>
  );
}
