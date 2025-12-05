import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const gellix = localFont({
  src: [
    { path: "./fonts/Gellix-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Gellix-Medium.woff", weight: "500", style: "normal" },
    { path: "./fonts/Gellix-SemiBold.woff", weight: "600", style: "normal" },
  ],
  variable: "--font-gellix",
  display: "swap",
})

export const metadata: Metadata = {
  title: "UX Research Co-pilot | Find Your Perfect Research Method",
  description:
    "An intelligent tool that guides you to the perfect research methodology. Answer questions about your project and get tailored recommendations with actionable steps.",
  openGraph: {
    title: "UX Research Co-pilot | Find Your Perfect Research Method",
    description:
      "Stop guessing which research method to use. Answer a few questions and get personalized UX research recommendations with timelines, tools, and presentation tips.",
    type: "website",
    siteName: "UX Research Co-pilot",
    images: [
      {
        url: "/icon.svg",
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
    images: ["/icon.svg"],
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
    <html lang="en" className="bg-background">
      <body className={`${gellix.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
