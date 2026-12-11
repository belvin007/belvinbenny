import { About } from '@/components/about'
import { Certifications } from '@/components/certifications'
import { Contact, SiteFooter } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Research } from '@/components/research'
import { SiteNav } from '@/components/site-nav'
import { Skills } from '@/components/skills'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Certifications />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
