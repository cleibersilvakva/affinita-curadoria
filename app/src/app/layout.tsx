import type { Metadata } from 'next'
import { AuthProvider } from '@/contexts/AuthContext'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'Affinitá Curadoria — Simule sua mesa dos sonhos',
  description:
    'Envie fotos dos seus objetos e receba uma composição visual sofisticada gerada por IA, com sugestões de produtos curados para celebrar com beleza.',
  keywords: [
    'decoração de mesa',
    'mesa posta',
    'curadoria',
    'eventos afetivos',
    'decoração eventos',
    'simulação decoração',
    'IA decoração',
  ],
  authors: [{ name: 'Affinitá Curadoria' }],
  openGraph: {
    title: 'Affinitá Curadoria — Simule sua mesa dos sonhos',
    description:
      'Celebre com beleza. Envie seus objetos e veja a composição ideal gerada por IA.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Affinitá Curadoria',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affinitá Curadoria',
    description: 'Simule sua mesa dos sonhos com IA',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                fontFamily: 'DM Sans, system-ui, sans-serif',
                background: '#FAF8F3',
                color: '#2C2416',
                border: '1px solid #EDE4CE',
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(44, 36, 22, 0.12)',
              },
              success: {
                iconTheme: {
                  primary: '#C9A96E',
                  secondary: '#FAF8F3',
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  )
}
