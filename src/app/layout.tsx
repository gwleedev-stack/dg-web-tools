import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { SessionProvider } from 'next-auth/react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const siteUrl = process.env.NEXTAUTH_URL || 'https://dgwebtools.vercel.app'

export const metadata: Metadata = {
  title: {
    default: 'DG Web Tools - 개발자를 위한 무료 온라인 도구',
    template: '%s | DG Web Tools',
  },
  description:
    '코드 포매터, 해시 생성기, JSON 뷰어, JWT 디코더 등 개발자를 위한 다양한 무료 온라인 도구를 제공합니다.',
  keywords: ['개발자 도구', '코드 포매터', '해시 생성기', 'JSON', 'JWT', 'Base64', 'RegEx'],
  authors: [{ name: 'DG Web Tools' }],
  creator: 'DG Web Tools',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: siteUrl,
    title: 'DG Web Tools - 개발자를 위한 무료 온라인 도구',
    description: '코드 포매터, 해시 생성기, JSON 뷰어 등 개발자를 위한 다양한 무료 온라인 도구',
    siteName: 'DG Web Tools',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DG Web Tools',
    description: '개발자를 위한 무료 온라인 도구 모음',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
