// import Construction from "@components/UnderConstruction/UnderConstruction";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGithub, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { siteData } from "@/data/siteData";

const Portfolio = () => {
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
                        className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/70"
                    >
                        <div className={`relative mb-5 aspect-[16/9] overflow-hidden rounded-lg bg-gradient-to-br ${project.previewClassName}`}>
                            <Image
                                src={project.image}
                                alt={project.imageAlt}
                                fill
                                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                                className="object-cover transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                        <h2 className="mb-2 text-xl sm:text-2xl font-semibold text-[#332a43] dark:text-slate-100">
                            {project.title}
                        </h2>
                        <p className="mb-5 flex-1 text-base leading-relaxed text-[#332a43] dark:text-slate-300">
                            {project.description}
                        </p>
                        <ul aria-label="Technologies" className="mb-5 flex flex-wrap items-center gap-3">
                            {project.technologies.map((technology) => (
                                <li key={technology.name} className="group relative">
                                    <span className="sr-only">{technology.name}</span>
                                    <Image
                                        src={technology.image}
                                        alt=""
                                        width={32}
                                        height={32}
                                        title={technology.name}
                                        className="h-8 w-8 object-contain transition-transform group-hover:scale-110"
                                    />
                                    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                                        {technology.name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                            {project.links.github && (
                                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700">
                                    <FontAwesomeIcon icon={faGithub} /> Source
                                </a>
                            )}
                            {project.links.appStore && (
                                <a href={project.links.appStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700">
                                    <FontAwesomeIcon icon={faApple} /> App Store
                                </a>
                            )}
                            {project.links.playStore && (
                                <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700">
                                    <FontAwesomeIcon icon={faGooglePlay} /> Play Store
                                </a>
                            )}
                            {project.links.website && (
                                <a href={project.links.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700">
                                    <FontAwesomeIcon icon={faGlobe} /> Live site
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
            {/* <div className="h-[400px]"><Construction /></div> */}
        </section>
    );
};

export default Portfolio;
