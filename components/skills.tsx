import { BarChart3, Bot, Cloud, Code2, Sparkles, Workflow } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const skillGroups = [
  {
    title: 'AI & Generative AI',
    icon: Sparkles,
    items: [
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Context Engineering',
      'Agentic AI Workflows',
      'Multi-Agent Systems',
      'LLM Evaluation (LLM-as-a-Judge)',
      'AI Guardrails',
      'Hallucination Detection',
    ],
  },
  {
    title: 'AI Tools & Platforms',
    icon: Bot,
    items: ['Dify', 'ChatGPT (Custom GPTs)', 'Claude', 'Gemini', 'Model Context Protocol (MCP)', 'Firecrawl', 'v0'],
  },
  {
    title: 'Programming & Data',
    icon: Code2,
    items: ['Python', 'Java', 'C++', 'SQL', 'R', 'Relational Data Modelling', 'Database Administration'],
  },
  {
    title: 'Cloud & Deployment',
    icon: Cloud,
    items: ['AWS (EC2, IAM, S3)', 'Docker', 'Node.js', 'GitHub', 'Vercel', 'Workflow Automation'],
  },
  {
    title: 'Data & Visualization',
    icon: BarChart3,
    items: [
      'Tableau',
      'Microsoft Excel',
      'Interactive Dashboard Design',
      'Data Storytelling',
      'Exploratory Data Analysis (EDA)',
      'Regression Analysis (R)',
      'Celonis Process Mining',
    ],
  },
  {
    title: 'Systems Design & Delivery',
    icon: Workflow,
    items: [
      'SDLC',
      'Requirements Gathering',
      'User Stories',
      'ERD',
      'DFD',
      'Stakeholder Communication',
      'Technical Documentation',
    ],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y bg-muted/30 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="skills-heading" eyebrow="Skills" title="Technical toolkit" />
        </Reveal>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = group.icon
            return (
              <li key={group.title} className="flex min-w-0">
                <Reveal delay={(i % 2) * 120} className="flex w-full">
                  <article className="group flex w-full flex-col gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:brand-gradient group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-semibold">{group.title}</h3>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
