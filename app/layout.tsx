import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import Footer from "./_components/footer"
import Navbar from "./_components/navbar"
import { ScrollToTop } from "@/components/ui/scroll-to-top"
import { Toaster } from "@/components/ui/sonner"
import NextTopLoader from "nextjs-toploader"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <NextTopLoader
          color="var(--secondary)"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px var(--secondary), 0 0 5px var(--secondary)"
        />

        <Navbar />

        <main className="min-h-dvh">{children}</main>

        <ScrollToTop />

        <Footer />
        <Toaster position="top-right" richColors theme="light" />
      </body>
    </html>
  )
}
