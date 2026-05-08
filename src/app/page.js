import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-3xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-6 text-center">
          <h1 className="text-4xl font-semibold text-slate-950">Content Broadcasting System</h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
            Secure role-based dashboards for teachers and principals, with scheduling, approval workflows, and a public live broadcast page.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/auth" className="rounded-2xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-700">
              Go to Login
            </Link>
            <Link href="/live/1" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-50">
              View Public Live Example
            </Link>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 text-left text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Demo credentials</p>
            <p>Teacher: teacher@example.com / 123</p>
            <p>Principal: principal@example.com / 123</p>
          </div>
        </div>
      </div>
    </main>
  )
}
