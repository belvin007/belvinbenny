import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const projects = [
  {
    name: 'NeuroBridge Ed — Generative AI Learning Support App',
    context: 'BIS 697x, Central Michigan University · Fall 2026',
    featured: true,
    link: { label: 'View on GitHub', href: 'https://github.com/belvin007/neurobridge-ed' },
    bullets: [
      'Co-built a generative AI application in Dify that gives autistic learners, parents and educators role-aware study routines and accommodation guidance, working in a three-member team',
      'Led system design for the Retrieval-Augmented Generation (RAG) knowledge base, gathering, trimming and structuring evidence-based sources such as AFIRM brief packets to ground responses',
      'Defined response guidelines and source rules for the workflow to keep answers accurate, accessible and traceable to trusted references',
    ],
    tags: ['Dify', 'Gemini', 'RAG', 'Prompt Engineering', 'AI Guardrails'],
  },
  {
    name: 'Cost-Aware Streaming Decision Support System',
    context: 'BIS 636, Central Michigan University · Jan – Apr 2026',
    bullets: [
      'Led systems analysis for a decision-support platform comparing costs across competing streaming providers, working with a four-member team',
      'Defined functional and non-functional requirements, mapped stakeholder needs and wrote traceable user stories, backed by ERDs, Level 0/1 DFDs and use case models',
    ],
    tags: ['SDLC', 'ERD', 'DFD', 'User Stories'],
  },
  {
    name: 'Plant Nursery Management System',
    context: 'Capstone, Bengaluru North University · Mar – Apr 2023',
    bullets: [
      'Designed a normalized SQL relational database for inventory, sales and customer data, ensuring data integrity and reliable reporting',
    ],
    tags: ['SQL', 'Relational DB'],
  },
  {
    name: 'Tourist Management System',
    context: 'Academic Project, Bengaluru North University · Jul – Aug 2023',
    bullets: [
      'Developed an application to replace manual tourism workflows, designing backend data models and user-facing interface flows',
    ],
    tags: ['Data Modelling', 'UX Flows'],
  },
]

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-y bg-muted/30 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="projects-heading" eyebrow="Projects" title="Things I've built" />
        </Reveal>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.name} className={p.featured ? 'flex min-w-0 md:col-span-2' : 'flex min-w-0'}>
              <Reveal delay={(i % 2) * 120} className="flex w-full">
                <article
                  className={
                    'flex w-full flex-col gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 sm:p-8' +
                    (p.featured ? ' border-primary/40' : '')
                  }
                >
                  <div className="flex flex-col gap-1">
                    {p.featured && (
                      <span className="w-fit rounded-full border border-primary/30 px-3 py-1 text-xs font-medium text-primary">
                        Featured
                      </span>
                    )}
                    <h3 className="text-pretty text-xl font-semibold">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.context}</p>
                  </div>
                  <ul className="flex flex-col gap-2 text-pretty leading-relaxed text-muted-foreground">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full brand-gradient" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        {p.link.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
