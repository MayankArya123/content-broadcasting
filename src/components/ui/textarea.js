"use client"

import { cn } from "@/lib/utils"

export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={cn(
        "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}
