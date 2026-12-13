"use client";

import { useEffect, useState } from "react";
import { siteData, type Project } from "@/data/siteData";
import ProjectDetails from "@/components/Body/ProjectDetails";
import ProjectGrid from "@/components/Body/ProjectGrid";
import Construction from "@components/UnderConstruction/UnderConstruction";

const Portfolio = () => {
    const [activeProject, setActiveProject] = useState<Project | null>(null);

    useEffect(() => {
        if (!activeProject) return;
        const scrollY = window.scrollY;
        const previousBodyStyles = {
            position: document.body.style.position,
            top: document.body.style.top,
            left: document.body.style.left,
            right: document.body.style.right,
            width: document.body.style.width,
            overflow: document.body.style.overflow,
        };
        const previousRootOverflow = document.documentElement.style.overflow;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setActiveProject(null);
        };
        document.addEventListener("keydown", closeOnEscape);
        document.body.style.position = "fixed";
        document.body.style.top = `-${scrollY}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            Object.assign(document.body.style, previousBodyStyles);
            document.documentElement.style.overflow = previousRootOverflow;
            window.scrollTo(0, scrollY);
        };
    }, [activeProject]);

    return (
        <section id="portfolio" className="h-full mb-12 sm:mb-20 contentWidth mainBody sectionDivider">
            <h1 className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass dark:text-sky-400">
                {siteData.content.portfolioHeading}
            </h1>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed font-medium mb-6 sm:mb-10 text-[#332a43] dark:text-slate-200">
                {siteData.content.portfolioIntro}
            </p>
            <ProjectGrid projects={siteData.projects} onSelectProject={setActiveProject} />
            {activeProject && <ProjectDetails project={activeProject} onClose={() => setActiveProject(null)} />}
            {/* <div className="h-[400px]"><Construction /></div> */}
        </section>
    );
};

export default Portfolio;
