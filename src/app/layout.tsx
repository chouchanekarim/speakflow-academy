import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { LanguageProvider } from '@/lib/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://speakflowacademy.com'),
  title: {
    default: 'SpeakFlow Academy — Learn English Online with AI',
    template: '%s | SpeakFlow Academy',
  },
  description:
    'Master English with live classes, AI-powered speaking practice, IELTS preparation, and personalized learning paths. Join 100,000+ learners worldwide.',
  keywords: [
    'learn English online',
    'English speaking courses',
    'IELTS preparation',
    'AI English tutor',
    'online English academy',
    'English conversation practice',
    'TOEFL preparation',
  ],
  authors: [{ name: 'SpeakFlow Academy' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://speakflowacademy.com',
    siteName: 'SpeakFlow Academy',
    title: 'SpeakFlow Academy — Learn English Smarter, Faster',
    description: 'Join thousands of learners improving their English through live classes, AI practice, and interactive lessons.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpeakFlow Academy',
    description: 'Master English with AI + Live Classes',
  },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LanguageProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
