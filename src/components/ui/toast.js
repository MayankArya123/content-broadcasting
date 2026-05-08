"use client"

import { createContext, useContext, useMemo, useState } from "react"
import { cn } from "@/lib/utils"

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = ({ title, description, variant = "default" }) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, title, description, variant }])
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 4000)
  }

  const value = useMemo(() => ({ addToast }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "rounded-xl border px-4 py-3 shadow-lg",
              toast.variant === "destructive"
                ? "border-red-300 bg-red-50 text-red-900"
                : "border-slate-200 bg-white text-slate-950"
            )}
          >
            <strong className="block text-sm font-semibold">{toast.title}</strong>
            {toast.description ? <p className="text-sm">{toast.description}</p> : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
