export function Card({ className = "", ...props }) {
  return <div className={`rounded-3xl border border-slate-200 bg-white shadow-sm ${className}`} {...props} />
}

export function CardHeader({ className = "", ...props }) {
  return <div className={`space-y-2 border-b border-slate-100 px-6 py-5 ${className}`} {...props} />
}

export function CardTitle({ className = "", ...props }) {
  return <h2 className={`text-lg font-semibold text-slate-950 ${className}`} {...props} />
}

export function CardDescription({ className = "", ...props }) {
  return <p className={`text-sm text-slate-600 ${className}`} {...props} />
}

export function CardContent({ className = "", ...props }) {
  return <div className={`px-6 py-5 ${className}`} {...props} />
}
