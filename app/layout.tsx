import './globals.css'
import './mobile.css'
import type { Metadata, Viewport } from 'next'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://whypratik.is-a.dev').replace(/\/+$/, '')
const siteName = 'Pratik'
const defaultTitle = 'Pratik — Developer, Designer & Creative Technologist'
const siteDescription =
  'Explore the portfolio of Pratik — developer & designer crafting interactive web apps, games, WebGL experiences, and refined UI/UX.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  category: 'portfolio',
  keywords: [
    'Pratik',
    'whypratik',
    'pratikvibes',
    'Pratik portfolio',
    'Pratik developer',
    'creative developer',
    'full stack developer',
    'frontend developer',
    'web developer portfolio',
    'interactive portfolio',
    'Next.js developer',
    'React developer',
    'TypeScript developer',
    'WebGL portfolio',
    'GSAP animations',
    'creative technologist',
    'UI UX designer',
    'web design',
    'motion design',
    'game developer',
    'indie web developer',
    'software engineer portfolio',
    'custom web applications',
    'branding and UI design',
    'scroll animation portfolio',
    'JavaScript developer',
    'student developer',
    'Notaforge',
    'Inkore',
    'freelance web developer',
  ],
  authors: [{ name: 'Pratik', url: siteUrl }],
  creator: 'Pratik',
  publisher: 'Pratik',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName,
    title: defaultTitle,
    description: siteDescription,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pratik — Developer & Creative Technologist Portfolio',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: siteDescription,
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteName,
      description: siteDescription,
      inLanguage: 'en-US',
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Pratik',
      url: `${siteUrl}/`,
      email: 'mailto:pratikisvibing@gmail.com',
      jobTitle: 'Developer & Designer',
      description: siteDescription,
      image: `${siteUrl}/og-image.jpg`,
      sameAs: ['https://github.com/pratikvibes'],
      knowsAbout: ['Web Development', 'UI/UX Design', 'WebGL', 'GSAP', 'Next.js', 'TypeScript', 'Game Development'],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/img/parch.jpg" fetchPriority="high" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=IBM+Plex+Mono&family=Cinzel+Decorative:wght@700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}