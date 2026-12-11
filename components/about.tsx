import { GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const education = [
  {
    degree: 'Master of Science in Information Systems',
    school: 'Central Michigan University',
    details: [
      'Major: Business Data Analytics',
      'Minor and elective focus in AI and Business',
      'Coursework: AI and Business (BIS 697x), Data Visualization (BIS 582), Systems Analysis & Design (BIS 636), Project Management, Database Management, Information Security',
    ],
    tag: 'Aug 2025 – Apr 2027',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'Bengaluru North University – KIMS',
    details: [
      'Specialization in Cloud Computing',
      'Coursework: data structures, software development, networking and enterprise systems',
    ],
    tag: 'Aug 2020 – Aug 2024',
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow="About" title="Education" />
        </Reveal>
        <ul className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {education.map((item, i) => (
            <li key={item.degree} className="flex min-w-0">
              <Reveal delay={i * 120} className="flex w-full">
                <article className="group flex w-full flex-col gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:brand-gradient group-hover:text-white">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-primary/30 px-3 py-1 text-xs font-medium text-primary">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-pretty text-xl font-semibold">{item.degree}</h3>
                    <p className="text-muted-foreground">{item.school}</p>
                  </div>
                  {item.details.length > 0 && (
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      {item.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full brand-gradient" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
