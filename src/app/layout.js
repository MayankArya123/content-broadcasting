import "./globals.css"
import { AuthProvider } from "@/context/AuthContext"
import { ToastProvider } from "@/components/ui/toast"

export const metadata = {
  title: "Content Broadcasting System",
  description: "Educational content broadcasting frontend",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
