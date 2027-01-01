import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Feedback Board | POSTCABINETS",
  description: "Collect feature requests, votes, and comments, and share a roadmap. 要望・投票・コメントを集め、ロードマップを公開する掲示板です。",
  openGraph: {
    title: "Feedback Board",
    description: "Collect feature requests, votes, and comments, and share a roadmap. 要望・投票・コメントを集め、ロードマップを公開する掲示板です。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
