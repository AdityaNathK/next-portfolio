import TechStackBadge from "@components/Body/TechBadge/TechStackBadge";
import TechImageBadge from "@components/Body/TechBadge/TechImageBadge";
import {
    faHtml5,
    faCss3Alt,
    faJs,
    faReact,
    faSass,
} from "@fortawesome/free-brands-svg-icons";

const Skills = () => (
    <section id="skills" aria-labelledby="skills-heading" className="mainBody mb-14 sm:mb-20 contentWidth">
        <h2 id="skills-heading" className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass dark:text-sky-400">
            My Skill Stack
        </h2>
        <div className="flex flex-wrap gap-3 sm:gap-4 items-center justify-start min-w-0">
            <TechStackBadge isSocial={false} tooltip="HTML" iconSrc={faHtml5} styleClass="htmlBrand" />
            <TechStackBadge isSocial={false} tooltip="CSS" iconSrc={faCss3Alt} styleClass="cssBrand" />
            <TechStackBadge isSocial={false} tooltip="JavaScript" iconSrc={faJs} styleClass="jsBrand" />
            <TechStackBadge isSocial={false} tooltip="React" iconSrc={faReact} styleClass="reactBrand" />
            <TechStackBadge isSocial={false} tooltip="SCSS" iconSrc={faSass} styleClass="scssBrand" />
            <TechImageBadge tooltip="Next.js" styleClass="nextBrand" />
            <TechImageBadge tooltip="Tailwind CSS" styleClass="tailwindBrand" />
            <TechImageBadge tooltip="Flutter" styleClass="flutterBrand" />
            <TechImageBadge tooltip="TypeScript" styleClass="tsBrand" />
        </div>
    </section>
);

export default Skills;
