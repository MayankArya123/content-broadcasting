export function Badge({ children, variant = "default", className = "" }) {
  const base = "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
  const styles = {
    default: "bg-slate-100 text-slate-800",
    success: "bg-emerald-100 text-emerald-800",
    warning: "bg-amber-100 text-amber-800",
    destructive: "bg-red-100 text-red-800",
    pending: "bg-sky-100 text-sky-800",
  }
  return <span className={`${base} ${styles[variant] || styles.default} ${className}`}>{children}</span>
}
