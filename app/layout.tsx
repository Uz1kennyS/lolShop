import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '品质好物，正品低价，高性价比，潮流大牌',
  description: '提供专业的购物体验',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900">{children}</body>
    </html>
  )
}
