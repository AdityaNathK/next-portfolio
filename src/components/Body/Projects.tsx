// import Construction from "@components/UnderConstruction/UnderConstruction";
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
                {siteData.projects.map((project, index) => (
                    <article
                        key={project.title}
                        className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/70"
                    >
                        <div
                            aria-hidden="true"
                            className={`mb-5 flex aspect-[16/9] items-end rounded-lg bg-gradient-to-br ${project.previewClassName} p-4`}
                        >
                            <span className="rounded bg-black/20 px-3 py-1 text-sm font-semibold text-white">
                                Sample Project {String(index + 1).padStart(2, "0")}
                            </span>
                        </div>
                        <h2 className="mb-2 text-xl sm:text-2xl font-semibold text-[#332a43] dark:text-slate-100">
                            {project.title}
                        </h2>
                        <p className="mb-5 flex-1 text-base leading-relaxed text-[#332a43] dark:text-slate-300">
                            {project.description}
                        </p>
                        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                                <li
                                    key={technology}
                                    className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                                >
                                    {technology}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
            {/* <div className="h-[400px]"><Construction /></div> */}
        </section>
    );
};

export default Portfolio;
