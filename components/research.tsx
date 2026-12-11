import { BookOpen } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Research() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="px-5 pt-20 sm:px-8 sm:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="research-heading" eyebrow="Research" title="Current research" />
        </Reveal>
        <Reveal>
          <article className="group flex flex-col gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:brand-gradient group-hover:text-white">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-primary/30 px-3 py-1 text-xs font-medium text-primary">
                Sept 2026 – Present
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-pretty text-xl font-semibold">Generative AI in Digital Strategizing</h3>
              <p className="text-muted-foreground">
                Business Information Systems Department, Central Michigan University · Under Dr. Ming Liu
              </p>
            </div>
            <ul className="flex flex-col gap-2 text-pretty leading-relaxed text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full brand-gradient" aria-hidden="true" />
                {'Drafting an individual research paper for the Journal of Strategic Information Systems special issue "Digital Strategizing: Emerging Forms and Underexplored Contexts"'}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full brand-gradient" aria-hidden="true" />
                {'Exploring generative AI as "strategic memory" in student organizations with yearly leadership turnover'}
              </li>
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
