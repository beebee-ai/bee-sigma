import { ChevronDown } from 'lucide-react'

export default function FAQ({ dict }: { dict: any }) {
  return (
    <section id="faq" className="py-10 md:py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 md:mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900">
            {dict.title}
          </h2>
        </div>

        <div className="mx-auto max-w-4xl space-y-3">
          {dict.items.map((item: any, index: number) => (
            <details
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-gold-200 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5">
                <h3 className="text-base md:text-lg font-bold leading-snug text-slate-900">
                  {item.question}
                </h3>
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180 group-open:text-gold-600" />
              </summary>
              <div className="px-5 pb-5 md:px-6 md:pb-6">
                <p className="border-t border-slate-100 pt-4 text-sm md:text-base leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
