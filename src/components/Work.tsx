import { androidProjects } from '../data/androidProjects'
import { experiments } from '../data/experiments'
import type { Project } from '../data/projectTypes'
import { websites } from '../data/websites'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

type ProjectGroupProps = {
  title: string
  intro: string
  projects: Project[]
  emptyText: string
}

function ProjectGroup({ title, intro, projects, emptyText }: ProjectGroupProps) {
  return (
    <div className="mt-16 first:mt-12">
      <Reveal>
        <h3 className="text-2xl font-extrabold sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-xl text-lg text-charcoal/80">{intro}</p>
      </Reveal>

      {projects.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      ) : (
        <Reveal className="mt-8">
          <p className="rounded-3xl border-2 border-dashed border-charcoal/15 px-6 py-10 text-center text-lg text-charcoal/70">
            {emptyText}
          </p>
        </Reveal>
      )}
    </div>
  )
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-deep-teal">
            Work
          </p>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Things I’ve built
          </h2>
        </Reveal>

        <ProjectGroup
          title="Android Applications"
          intro="Apps from my professional work. The links open Google Play."
          projects={androidProjects}
          emptyText=""
        />
        <ProjectGroup
          title="Websites"
          intro="Sites I’ve built, including freelance work."
          projects={websites}
          emptyText=""
        />
        <ProjectGroup
          title="Personal Experiments"
          intro="Small apps, prototypes and creative-coding ideas."
          projects={experiments}
          emptyText="Little experiments will land here soon."
        />
      </div>
    </section>
  )
}