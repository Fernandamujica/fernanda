import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "UX Research Co-pilot | Find Your Perfect Research Method",
  description:
    "An intelligent tool that guides you to the perfect research methodology. Answer questions about your project and get tailored recommendations with actionable steps.",
  generator: "v0.app",
  openGraph: {
    title: "UX Research Co-pilot | Find Your Perfect Research Method",
    description:
      "Stop guessing which research method to use. Answer a few questions and get personalized UX research recommendations with timelines, tools, and presentation tips.",
    type: "website",
    siteName: "UX Research Co-pilot",
    images: [
      {
        url: "/nubank-logo.png",
        width: 1200,
        height: 630,
        alt: "UX Research Co-pilot by Nubank",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UX Research Co-pilot | Find Your Perfect Research Method",
    description:
      "Stop guessing which research method to use. Get personalized UX research recommendations with timelines, tools, and presentation tips.",
    images: ["/nubank-logo.png"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
