'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import dynamic from 'next/dynamic'

const ContactModal = dynamic(() => import('./ContactModal'), { ssr: false })

export default function Hero({ dict, modalDict, lang }: { dict: any; modalDict: any; lang: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const headlineLines = Array.isArray(dict.headlineLines) && dict.headlineLines.length > 0
    ? dict.headlineLines
    : [dict.headline]
  const description = dict.description ?? ''
  const noWrapTail = typeof dict.descriptionNoWrapTail === 'string'
    ? dict.descriptionNoWrapTail
    : ''
  const hasNoWrapTail = noWrapTail.length > 0 && description.endsWith(noWrapTail)
  const descriptionLead = hasNoWrapTail
    ? description.slice(0, -noWrapTail.length)
    : description

  return (
    <section
      id="home"
      className="relative md:min-h-[90vh] flex items-center justify-center pt-24 pb-16 md:pt-24 md:pb-16 overflow-hidden text-white"
      style={{ backgroundColor: '#111008' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c8a020]/20 rounded-full blur-[60px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#c8a020]/10 rounded-full blur-[60px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="w-full max-w-5xl mx-auto text-center">
          <p
            className="mb-4 text-sm md:text-base font-semibold"
            style={{ color: '#c8a020' }}
          >
            {dict.eyebrow}
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-[800] mb-6 leading-[1.15] text-white text-center">
            {headlineLines.map((line: string, index: number) => (
              <span key={index} className="block text-balance">
                {line}
              </span>
            ))}
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-base md:text-xl leading-relaxed text-slate-200 text-pretty">
            {descriptionLead}
            {hasNoWrapTail ? (
              <span className="whitespace-nowrap">{noWrapTail}</span>
            ) : null}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-[30px] text-[#111008] font-bold transition-all shadow-lg hover:opacity-90 flex items-center justify-center gap-2 text-sm md:text-base"
              style={{ backgroundColor: '#c8a020' }}
            >
              {dict.cta}
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <a
              href={`/${lang}/industry/education`}
              className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-[30px] bg-transparent font-semibold hover:bg-white/5 transition-all flex items-center justify-center text-sm md:text-base"
              style={{ border: '1px solid rgba(255, 255, 255, 0.4)', color: 'rgba(255, 255, 255, 0.8)' }}
            >
              {dict.secondaryCta}
            </a>
          </div>

          <ul className="mt-8 grid gap-3 text-left text-sm text-slate-200 md:grid-cols-3">
            {(dict.evidence ?? []).map((item: string, index: number) => (
              <li key={index} className="flex items-start gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a020]" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {isModalOpen && (
        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          dict={modalDict}
          lang={lang}
        />
      )}
    </section>
  )
}
