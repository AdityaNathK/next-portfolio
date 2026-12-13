"use client";

// import Construction from "@components/UnderConstruction/UnderConstruction";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGithub, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faGlobe, faXmark } from "@fortawesome/free-solid-svg-icons";
import { siteData, type Project } from "@/data/siteData";

const ProjectLinks = ({ project }: { project: Project }) => (
    <div className="flex flex-wrap gap-2">
        {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400">
                <FontAwesomeIcon icon={faGithub} /> Source
            </a>
        )}
        {project.links.appStore && (
            <a href={project.links.appStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400">
                <FontAwesomeIcon icon={faApple} /> App Store
            </a>
        )}
        {project.links.playStore && (
            <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400">
                <FontAwesomeIcon icon={faGooglePlay} /> Play Store
            </a>
        )}
        {project.links.website && (
            <a href={project.links.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400">
                <FontAwesomeIcon icon={faGlobe} /> Live site
            </a>
        )}
    </div>
);

const Portfolio = () => {
    const [activeProject, setActiveProject] = useState<Project | null>(null);

    useEffect(() => {
        if (!activeProject) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setActiveProject(null);
        };
        document.addEventListener("keydown", closeOnEscape);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.body.style.overflow = "";
        };
    }, [activeProject]);

    return (
        <section id="portfolio" className="h-full mb-14 sm:mb-20 contentWidth mainBody">
            <h1 className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass dark:text-sky-400">
                {siteData.content.portfolioHeading}
            </h1>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed font-medium mb-6 sm:mb-10 text-[#332a43] dark:text-slate-200">
                {siteData.content.portfolioIntro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                {siteData.projects.map((project) => (
                    <article
                        key={project.title}
                        className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-400 hover:shadow-lg hover:shadow-red-400/10 dark:border-white/10 dark:bg-slate-800/70 dark:hover:border-sky-400 dark:hover:shadow-sky-400/10"
                    >
                        <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            aria-label={`View details for ${project.title}`}
                            className="flex w-full flex-1 flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
                        >
                            <div className={`relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-lg bg-gradient-to-br ${project.previewClassName}`}>
                                <Image
                                    src={project.image}
                                    alt={project.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h2 className="mb-2 text-xl font-semibold text-[#332a43] transition-colors group-hover:text-red-500 sm:text-2xl dark:text-slate-100 dark:group-hover:text-sky-400">
                                {project.title}
                            </h2>
                            <p className="mb-5 flex-1 text-base leading-relaxed text-[#332a43] dark:text-slate-300">
                                {project.description}
                            </p>
                            <ul aria-label="Technologies" className="flex flex-wrap items-center gap-3">
                                {project.technologies.map((technology) => (
                                    <li key={technology.name} className="group/tech relative">
                                        <span className="sr-only">{technology.name}</span>
                                        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white shadow-sm transition-all group-hover/tech:scale-105 group-hover/tech:border-red-400 dark:border-slate-500 dark:bg-white dark:group-hover/tech:border-sky-400">
                                            <Image
                                                src={technology.lightImage ?? technology.image}
                                                alt=""
                                                width={28}
                                                height={28}
                                                title={technology.name}
                                                className="h-7 w-7 object-contain"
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
                            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-white/10">
                                <ProjectLinks project={project} />
                            </div>
                        )}
                    </article>
                ))}
            </div>
            {activeProject && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setActiveProject(null);
                    }}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-dialog-title"
                        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900"
                    >
                        <button
                            type="button"
                            onClick={() => setActiveProject(null)}
                            aria-label="Close project details"
                            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition-colors hover:bg-red-400 hover:text-white dark:bg-slate-900/90 dark:text-white dark:hover:bg-sky-500"
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                        <div className={`relative aspect-[16/8] w-full bg-gradient-to-br ${activeProject.previewClassName}`}>
                            <Image src={activeProject.image} alt={activeProject.imageAlt} fill sizes="(min-width: 672px) 672px, 100vw" className="object-cover" />
                        </div>
                        <div className="p-5 sm:p-7">
                            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500 dark:text-sky-400">Project overview</p>
                            <h2 id="project-dialog-title" className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{activeProject.title}</h2>
                            <p className="mb-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">{activeProject.description}</p>
                            <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Built with</h3>
                            <ul className="mb-6 flex flex-wrap gap-4">
                                {activeProject.technologies.map((technology) => (
                                    <li key={technology.name} className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white dark:border-slate-500 dark:bg-white">
                                            <Image src={technology.lightImage ?? technology.image} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
                                        </span>
                                        {technology.name}
                                    </li>
                                ))}
                            </ul>
                            {(activeProject.links.github || activeProject.links.appStore || activeProject.links.playStore || activeProject.links.website) && (
                                <>
                                    <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Project links</h3>
                                    <ProjectLinks project={activeProject} />
                                </>
                            )}
                        </div>
                    </section>
                </div>
            )}
            {/* <div className="h-[400px]"><Construction /></div> */}
        </section>
    );
};

export default Portfolio;
