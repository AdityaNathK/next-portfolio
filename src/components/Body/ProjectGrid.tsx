"use client";

import Image from "next/image";
import type { Project } from "@/data/siteData";
import { ProjectLinks } from "@/components/Body/ProjectDetails";

type ProjectGridProps = {
    projects: Project[];
    onSelectProject: (project: Project) => void;
};

const ProjectGrid = ({ projects, onSelectProject }: ProjectGridProps) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {projects.map((project) => (
            <article
                key={project.title}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white/80 p-2.5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-400 hover:shadow-lg hover:shadow-red-400/10 sm:rounded-xl sm:p-5 dark:border-white/10 dark:bg-slate-800/70 dark:hover:border-sky-400 dark:hover:shadow-sky-400/10"
            >
                <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="flex w-full flex-1 flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
                >
                    <div className={`relative mb-3 aspect-[16/10] w-full overflow-hidden rounded-md bg-gradient-to-br sm:mb-5 sm:aspect-[16/9] sm:rounded-lg ${project.previewClassName}`}>
                        <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                        <h2 className="text-base font-semibold leading-tight text-[#332a43] transition-colors group-hover:text-red-500 sm:mb-2 sm:text-xl lg:text-2xl dark:text-slate-100 dark:group-hover:text-sky-400">
                        {project.title}
                    </h2>
                    <p className="projectCardDescription mt-1 text-xs leading-snug text-[#332a43] sm:mb-5 sm:mt-0 sm:flex-1 sm:text-base sm:leading-relaxed dark:text-slate-300">
                        {project.shortDescription ?? project.description}
                    </p>
                    <ul aria-label="Technologies" className="mt-3 flex flex-wrap items-center gap-2 sm:mt-0 sm:gap-3">
                        {project.technologies.map((technology) => (
                            <li key={technology.name} className="group/tech relative">
                                <span className="sr-only">{technology.name}</span>
                                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-300 bg-white shadow-sm transition-all group-hover/tech:scale-105 group-hover/tech:border-red-400 sm:h-11 sm:w-11 sm:rounded-lg dark:border-slate-500 dark:bg-white dark:group-hover/tech:border-sky-400">
                                    <Image
                                        src={technology.lightImage ?? technology.image}
                                        alt=""
                                        width={28}
                                        height={28}
                                        title={technology.name}
                                        className="h-[18px] w-[18px] object-contain sm:h-7 sm:w-7"
                                    />
                                </span>
                                <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover/tech:opacity-100">
                                    {technology.name}
                                </span>
                            </li>
                        ))}
                    </ul>
                </button>
                {(project.links.github || project.links.appStore || project.links.playStore || project.links.website) && (
                    <div className="mt-4 hidden border-t border-slate-200 pt-3 sm:block dark:border-white/10">
                        <ProjectLinks project={project} />
                    </div>
                )}
            </article>
        ))}
    </div>
);

export default ProjectGrid;
