import type { sideProjects } from "@/content/resume";

type Projects = typeof sideProjects;

export function SideProjectGrid({ projects }: { projects: Projects }) {
  return (
    <div>
      <h2 className="flex items-center gap-3 text-2xl tracking-tight">
        <span className="h-6 w-1 rounded-full bg-[#f03434]" aria-hidden="true" />
        {projects.title}
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {projects.items.map((project) => (
          <a
            key={project.href}
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] text-white no-underline transition hover:border-white/25"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
              </span>
              <span className="mx-auto max-w-[70%] truncate rounded-full bg-white/5 px-3 py-0.5 text-[11px] text-white/45">
                {project.host}
              </span>
            </div>
            <img src={project.src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg tracking-tight">{project.title}</h3>
                <span className="text-lg leading-none text-[#f03434]" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-white/55">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/55">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
