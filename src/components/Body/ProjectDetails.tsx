"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGithub, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faGlobe, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "@/data/siteData";

export const ProjectLinks = ({ project }: { project: Project }) => (
    <div className="flex flex-wrap gap-2">
        {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGithub} /> Source</a>}
        {project.links.appStore && <a href={project.links.appStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faApple} /> App Store</a>}
        {project.links.playStore && <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGooglePlay} /> Play Store</a>}
        {project.links.website && <a href={project.links.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGlobe} /> Live site</a>}
    </div>
);

type ProjectDetailsProps = {
    project: Project;
    onClose: () => void;
};

const ProjectDetails = ({ project, onClose }: ProjectDetailsProps) => createPortal(
    <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto overscroll-contain bg-slate-950/70 p-3 backdrop-blur-sm sm:items-center sm:p-4">
        <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:max-h-[calc(100dvh-2rem)]"
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition-colors hover:bg-red-400 hover:text-white dark:bg-slate-900/90 dark:text-white dark:hover:bg-sky-500"
            >
                <FontAwesomeIcon icon={faXmark} />
            </button>
            <div className={`relative aspect-[16/8] w-full bg-gradient-to-br ${project.previewClassName}`}>
                <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 672px) 672px, 100vw" className="object-cover" />
            </div>
            <div className="p-5 sm:p-7">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500 dark:text-sky-400">Project overview</p>
                <h2 id="project-dialog-title" className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{project.title}</h2>
                <p className="mb-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">{project.description}</p>
                <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Built with</h3>
                <ul className="mb-6 flex flex-wrap gap-4">
                    {project.technologies.map((technology) => (
                        <li key={technology.name} className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white dark:border-slate-500 dark:bg-white">
                                <Image src={technology.lightImage ?? technology.image} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
                            </span>
                            {technology.name}
                        </li>
                    ))}
                </ul>
                {(project.links.github || project.links.appStore || project.links.playStore || project.links.website) && (
                    <>
                        <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Project links</h3>
                        <ProjectLinks project={project} />
                    </>
                )}
            </div>
        </section>
    </div>,
    document.body
);

export default ProjectDetails;
