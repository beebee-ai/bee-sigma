import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { getDictionary } from '@/lib/dictionaries'
import { buildAlternates, type Locale } from '@/lib/seo'
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd } from '@/lib/jsonld'
import Hero from '@/components/Hero'

const ServedClients = dynamic(() => import('@/components/ServedClients'))
const TrustedBy = dynamic(() => import('@/components/TrustedBy'))
const PainPoints = dynamic(() => import('@/components/PainPoints'))
const Solutions = dynamic(() => import('@/components/Solutions'))
const Services = dynamic(() => import('@/components/Services'))
const About = dynamic(() => import('@/components/About'))
const Testimonials = dynamic(() => import('@/components/Testimonials'))
const CaseEvidence = dynamic(() => import('@/components/CaseEvidence'))
const FAQ = dynamic(() => import('@/components/FAQ'))

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params

  return {
    alternates: buildAlternates(lang as Locale, '/'),
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  const faqJsonLd = buildFAQPageJsonLd(locale, dict)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, dict)

  return (
    <>
      <script
        id="home-faq-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        id="home-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Hero dict={dict.hero} modalDict={dict.contactModal} lang={lang} />
      <ServedClients dict={dict.servedClients} />
      <TrustedBy dict={dict.trustedBy} />
      <CaseEvidence dict={dict.caseEvidence} />
      <PainPoints dict={dict.generalPainPoints} />
      <Services dict={dict.services} />
      <Solutions dict={dict.solutions} />
      <About dict={dict.about} />
      <FAQ dict={dict.homeFAQ} />
      <Testimonials dict={dict.testimonials} />
    </>
  )
}
