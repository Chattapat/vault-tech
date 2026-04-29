import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Plausible } from '@/components/Plausible'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Vault-tech — AI equities, terminal-style.',
    template: '%s · Vault-tech',
  },
  description:
    'A finance media outlet for the AI era — covering AI-related equities, earnings, and sector analysis with a developer-first aesthetic.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-base text-fg-primary">
        <ThemeProvider>{children}</ThemeProvider>
        <Plausible />
      </body>
    </html>
  )
}
