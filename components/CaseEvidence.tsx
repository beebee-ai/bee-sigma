import { CheckCircle2 } from 'lucide-react'

export default function CaseEvidence({ dict }: { dict: any }) {
  return (
    <section id="cases" className="py-10 md:py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 md:mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4">
            {dict.title}
          </h2>
          <p className="text-sm md:text-lg text-slate-600 leading-relaxed">
            {dict.subtitle}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {dict.items.map((item: any, index: number) => (
            <article
              key={index}
              className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6 shadow-sm"
            >
              <div className="mb-5 flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {dict.labels.clientType}
                  </p>
                  <h3 className="mt-1 text-base md:text-lg font-bold text-slate-900 leading-snug">
                    {item.clientType}
                  </h3>
                </div>
              </div>

              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-semibold text-amber-700">
                    {dict.labels.problem}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {item.problem}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-blue-700">
                    {dict.labels.solution}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {item.solution}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-emerald-700">
                    {dict.labels.result}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 leading-relaxed">
                    {item.result}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
