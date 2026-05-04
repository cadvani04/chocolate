import type { Metadata } from 'next'
import { Montserrat, EB_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const garamond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chocolate Santa Cruz – American Food Celebrating Diversity',
  description:
    'Restaurant and Bar in the heart of Santa Cruz. Real food celebrating American diversity. Open daily for lunch & dinner. Celebrating 26 years!',
  keywords: ['restaurant', 'Santa Cruz', 'bar', 'lunch', 'dinner', 'chocolate', 'Pacific Avenue'],
  openGraph: {
    title: 'Chocolate Santa Cruz – American Food Celebrating Diversity',
    description: 'Restaurant and Bar in the heart of Santa Cruz. Celebrating 26 years of real food and American diversity.',
    url: 'https://chocolatesantacruz.com',
    type: 'website',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${garamond.variable} bg-[#f5f1eb]`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
