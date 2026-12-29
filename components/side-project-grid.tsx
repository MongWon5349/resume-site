import type { sideProjects } from "@/content/resume";

type Projects = typeof sideProjects;

export function SideProjectGrid({ projects }: { projects: Projects }) {
  return (
    <div>
      <h2 className="section-banner">{projects.title}</h2>
      <div className="mt-10 space-y-8">
        {projects.items.map((project) => (
          <article
            key={project.href}
            className="grid overflow-hidden rounded-[28px] border border-white/12 bg-[#0c0c0c] lg:grid-cols-[1.2fr_0.8fr]"
          >
            <a href={project.href} target="_blank" rel="noreferrer" className="block bg-black">
              <img src={project.src} alt={project.title} className="aspect-[16/10] h-full w-full object-cover object-top" />
            </a>
            <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
              <p className="text-sm tracking-wide text-[#f03434]">{project.role}</p>
              <h3 className="mt-3 text-3xl tracking-tight">{project.title}</h3>
              <p className="mt-4 leading-7 text-white/65">{project.summary}</p>
              <dl className="mt-6 space-y-4">
                {project.points.map((point) => (
                  <div key={point.label} className="grid gap-1 sm:grid-cols-[3.5rem_1fr] sm:gap-4">
                    <dt className="text-sm text-white/40">{point.label}</dt>
                    <dd className="text-sm leading-6 text-white/75">{point.text}</dd>
                  </div>
                ))}
              </dl>
              <a href={project.href} target="_blank" rel="noreferrer" className="chapter-link mt-8 self-start">
                <span>{project.cta}</span>
                <span className="chapter-link__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
