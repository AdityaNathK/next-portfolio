import TechStackBadge from "@components/Body/TechBadge/TechStackBadge";
import TechImageBadge from "@components/Body/TechBadge/TechImageBadge";
import { portfolioData } from "@/data/portfolioData";

const Skills = () => (
    <section id="skills" aria-labelledby="skills-heading" className="mainBody mb-12 sm:mb-20 contentWidth sectionDivider">
        <h2 id="skills-heading" className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass dark:text-sky-400">
            {portfolioData.skillsHeading}
        </h2>
        <div className="flex flex-wrap gap-3 sm:gap-4 items-center justify-start min-w-0">
            {portfolioData.skills.map((skill) =>
                skill.type === "fontawesome" ? (
                    <TechStackBadge
                        key={skill.name}
                        isSocial={false}
                        tooltip={skill.name}
                        iconSrc={skill.icon}
                        styleClass={skill.styleClass}
                    />
                ) : (
                    <TechImageBadge
                        key={skill.name}
                        tooltip={skill.name}
                        styleClass={skill.styleClass}
                    />
                )
            )}
        </div>
    </section>
);

export default Skills;
