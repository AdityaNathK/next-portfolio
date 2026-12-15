"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGithub, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "@/data/portfolioData";

const ProjectLinks = ({ project }: { project: Project }) => (
    <div className="flex flex-wrap gap-2">
        {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGithub} /> Source</a>}
        {project.links.appStore && <a href={project.links.appStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faApple} /> App Store</a>}
        {project.links.playStore && <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGooglePlay} /> Play Store</a>}
        {project.links.website && <a href={project.links.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-sky-400"><FontAwesomeIcon icon={faGlobe} /> Live site</a>}
    </div>
);

export default ProjectLinks;
