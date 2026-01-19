import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = { variable: "--font-playfair" }; // Declare playfair variable
const montserrat = { variable: "--font-montserrat" }; // Declare montserrat variable

export const metadata: Metadata = {
  title: "Kanakam - Heritage Indian Jewellery",
  description:
    "Celebrating centuries of Indian craftsmanship. Kanakam brings you exquisite handcrafted gold and precious stone jewellery, rooted in tradition and designed for modern elegance.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${jost.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
