import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const roles = [
  {
    title: 'Graduate Assistant — Business Information Systems Department',
    org: 'College of Business Administration, Central Michigan University',
    dates: 'Aug 2026 – Present',
    bullets: [
      'Support faculty research papers under the guidance of a faculty advisor, strengthening academic research and analytical skills',
      'Deliver presentations to undergraduate students to promote BIS courses and program offerings',
      'Represent the BIS Department at university events, engaging with students, faculty and visitors',
      'Provide day-to-day administrative and office support in the BIS department office',
    ],
  },
  {
    title: 'Student Assistant — Social Media & Web Content',
    org: 'CMU Honors Program, Central Michigan University',
    dates: 'Aug 2025 – Present',
    bullets: [
      "Create and manage digital content for the Honors Program's social media channels and website, supporting student engagement",
      'Design promotional flyers (Track II, Scholarships and general Honors Program) and maintain web content in Wix Studio',
    ],
  },
  {
    title: 'IT Support Specialist',
    org: 'FEZA Interiors · Kochi, Kerala, India',
    dates: 'Mar 2024 – Dec 2024',
    bullets: [
      'Diagnosed and resolved hardware, software and network issues across all departments, maintaining business continuity and minimizing downtime',
      'Installed, configured and updated enterprise systems and applications, maintaining change logs for audit-ready documentation',
      'Conducted end-user training sessions on IT tools and systems, improving staff efficiency and standardizing procedures',
      'Enforced cybersecurity protocols and data backup procedures, ensuring data integrity and security compliance',
      'Monitored network infrastructure and kept structured records of issues, fixes and updates, escalating vulnerabilities to reduce risk',
    ],
  },
  {
    title: 'Social Media Manager (Leadership)',
    org: 'Business Communication RSO, Central Michigan University',
    dates: 'Aug 2025 – Present',
    bullets: [],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title="Where I've been working"
          />
        </Reveal>
        <ol className="relative flex flex-col gap-6 border-l-2 border-primary/25 pl-8 sm:pl-10">
          {roles.map((role, i) => (
            <li key={role.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(2rem+7px)] top-7 flex size-3 items-center justify-center rounded-full brand-gradient ring-4 ring-primary/20 sm:-left-[calc(2.5rem+7px)]"
              />
              <Reveal delay={Math.min(i, 2) * 120}>
                <article className="rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <h3 className="text-pretty text-lg font-semibold">{role.title}</h3>
                    <span className="shrink-0 text-sm text-muted-foreground">{role.dates}</span>
                  </div>
                  <p className="text-sm font-medium text-primary">{role.org}</p>
                  {role.bullets.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-2 text-pretty leading-relaxed text-muted-foreground">
                      {role.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full brand-gradient" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
