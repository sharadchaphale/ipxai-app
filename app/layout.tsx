import type { Metadata } from "next"
import { SpeedInsightsWrapper } from "@/components/SpeedInsights"
import "./globals.css"

export const metadata: Metadata = {
  title: "ipxai - Creator Network",
  description: "Creator Network platform - Monetize. Connect. Relax. Earn while you create.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsightsWrapper />
      </body>
    </html>
  )
}
