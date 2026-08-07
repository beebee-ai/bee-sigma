import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { getDictionary } from '@/lib/dictionaries'
import { SITE_URL, getLocalizedUrl, type Locale } from '@/lib/seo'
import {
  buildFounderJsonLd,
  buildOrganizationJsonLd,
  buildServiceJsonLd,
  buildWebSiteJsonLd,
} from '@/lib/jsonld'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const dict = await getDictionary(lang as 'en' | 'zh')
  
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.metadata.title,
    description: dict.metadata.description,
    robots: {
      index: true,
      follow: true,
    },
    formatDetection: {
      telephone: false,
    },
    icons: {
      icon: '/favicon.ico',
      apple: '/apple-touch-icon-180x180.png',
    },
    openGraph: {
      title: dict.metadata.title,
      description: dict.metadata.description,
      images: ['/og-image.png'],
      type: 'website',
      url: getLocalizedUrl(lang as Locale, '/'),
      siteName: 'BEE Sigma',
      locale: lang === 'zh' ? 'zh_CN' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.metadata.title,
      description: dict.metadata.description,
      images: ['/og-image.png'],
    },
    verification: {
      google: 'GnBKYNf13NrI8hoWx3Ji7xRlNdV4mwrYUqoTUl758vc',
    }
  }
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = lang as 'en' | 'zh'
  const dict = await getDictionary(locale)
  const organizationJsonLd = buildOrganizationJsonLd(locale, dict)
  const serviceJsonLd = buildServiceJsonLd(locale, dict)
  const webSiteJsonLd = buildWebSiteJsonLd()
  const founderJsonLd = buildFounderJsonLd(locale, dict)

  return (
    <html lang={lang}>
      <head>
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="renderer" content="webkit" />
        <meta name="layoutmode" content="standard" />
        <meta name="imagemode" content="force" />
        <meta name="wap-font-scale" content="no" />
        <script
          id="organization-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          id="website-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <script
          id="founder-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
        />
        <script
          id="services-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 flex flex-col min-h-screen" suppressHydrationWarning>
        <Navbar dict={dict.nav} modalDict={dict.contactModal} lang={locale} />
        <main className="flex-grow">
          {children}
        </main>
        <Footer dict={{ ...dict.footer, emails: dict.contactModal.emails }} lang={locale} />
      </body>
    </html>
  )
}
