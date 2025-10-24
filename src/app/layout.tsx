import './globals.css'
import { ReactQueryProvider } from '@/lib/react-query'
import { ThemeProvider } from 'next-themes'


export const metadata = {
  title: 'Productivity Dashboard',
  description: 'Personal productivity dashboard built with Next.js + Supabase'
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="en" suppressHydrationWarning>
    <body className="bg-background text-foreground min-h-screen">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ReactQueryProvider>
          <main className="container mx-auto p-4">{children}</main>
        </ReactQueryProvider>
      </ThemeProvider>
    </body>
  </html>
  )
}