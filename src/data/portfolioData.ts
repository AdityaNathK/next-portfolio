import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
    faCss3Alt,
    faHtml5,
    faJs,
    faReact,
    faSass,
} from "@fortawesome/free-brands-svg-icons";

export type Skill =
    | { name: string; type: "fontawesome"; icon: IconProp; styleClass: string }
    | { name: string; type: "image"; styleClass: string };

export type Project = {
    title: string;
    description: string;
    shortDescription?: string;
    image: string;
    imageAlt: string;
    technologies: { name: string; image: string; lightImage?: string }[];
    previewClassName: string;
    links: {
        github?: string;
        appStore?: string;
        playStore?: string;
        website?: string;
    };
};

/** Edit this file to update the portfolio section without changing site metadata. */
export const portfolioData = {
    heading: "Portfolio",
    intro:
        "In this portfolio, you'll find a collection of work that highlights my dedication to creating clean and intuitive user interfaces. These sample cards are placeholders for project details.",
    skillsHeading: "My Skill Stack",
    projects: [
        {
            title: "Portfolio Website",
            description: "A responsive personal site presenting projects, skills, and contact details.",
            shortDescription: "Responsive portfolio for projects, skills, and contact details.",
            image: "/assets/images/portfolio-web.png",
            imageAlt: "Illustrated web developer working at a laptop",
            technologies: [
                { name: "Next.js", image: "/assets/images/fa-next.svg", lightImage: "/assets/images/fa-next-dark.svg" },
                { name: "TypeScript", image: "/assets/images/fa-typescript.svg", lightImage: "/assets/images/fa-typescript-dark.svg" },
                { name: "Tailwind CSS", image: "/assets/images/fa-tailwind.svg", lightImage: "/assets/images/fa-tailwind-dark.svg" },
            ],
            previewClassName: "from-sky-400 to-indigo-700",
            links: {
                website: "https://adityanath.vercel.app",
            },
        },
        {
            title: "Mobile App Concept",
            description: "A sample mobile interface focused on clear navigation and accessible controls.",
            shortDescription: "Mobile UI concept with simple, accessible navigation.",
            image: "/assets/images/anime.jpg",
            imageAlt: "Illustrated mobile app design project preview",
            technologies: [
                { name: "Flutter", image: "/assets/images/fa-flutter.svg", lightImage: "/assets/images/fa-flutter-dark.svg" },
                { name: "Dart", image: "/assets/images/fa-flutter.svg", lightImage: "/assets/images/fa-flutter-dark.svg" },
                { name: "Figma", image: "/assets/images/fa-css.svg", lightImage: "/assets/images/fa-css-dark.svg" },
            ],
            previewClassName: "from-rose-300 to-orange-500",
            links: {
                github: "https://example.com/github/mobile-app-concept",
                appStore: "https://example.com/app-store/mobile-app-concept",
                playStore: "https://example.com/play-store/mobile-app-concept",
            },
        },
        {
            title: "Analytics Dashboard",
            description: "A sample dashboard layout for reviewing useful metrics and activity at a glance.",
            shortDescription: "Dashboard concept for key metrics and recent activity.",
            image: "/assets/images/anime.jpg",
            imageAlt: "Illustrated analytics and web development project preview",
            technologies: [
                { name: "React", image: "/assets/images/fa-react.svg", lightImage: "/assets/images/fa-react-dark.svg" },
                { name: "CSS", image: "/assets/images/fa-css.svg", lightImage: "/assets/images/fa-css-dark.svg" },
                { name: "JavaScript", image: "/assets/images/fa-js-dark.svg", lightImage: "/assets/images/fa-js-dark.svg" },
            ],
            previewClassName: "from-emerald-300 to-teal-700",
            links: {
                github: "https://example.com/github/analytics-dashboard",
                website: "https://example.com/analytics-dashboard",
            },
        },
        ...Array.from({ length: 3 }, () => ({
            title: "Mobile App Concept",
            description: "A sample mobile interface focused on clear navigation and accessible controls.",
            shortDescription: "Mobile UI concept with simple, accessible navigation.",
            image: "/assets/images/anime.jpg",
            imageAlt: "Illustrated mobile app design project preview",
            technologies: [
                { name: "Flutter", image: "/assets/images/fa-flutter.svg", lightImage: "/assets/images/fa-flutter-dark.svg" },
                { name: "Dart", image: "/assets/images/fa-flutter.svg", lightImage: "/assets/images/fa-flutter-dark.svg" },
                { name: "Figma", image: "/assets/images/fa-css.svg", lightImage: "/assets/images/fa-css-dark.svg" },
            ],
            previewClassName: "from-rose-300 to-orange-500",
            links: {},
        })),
    ] satisfies Project[],
    skills: [
        { name: "HTML", type: "fontawesome", icon: faHtml5, styleClass: "htmlBrand" },
        { name: "CSS", type: "fontawesome", icon: faCss3Alt, styleClass: "cssBrand" },
        { name: "JavaScript", type: "fontawesome", icon: faJs, styleClass: "jsBrand" },
        { name: "React", type: "fontawesome", icon: faReact, styleClass: "reactBrand" },
        { name: "SCSS", type: "fontawesome", icon: faSass, styleClass: "scssBrand" },
        { name: "Next.js", type: "image", styleClass: "nextBrand" },
        { name: "Tailwind CSS", type: "image", styleClass: "tailwindBrand" },
        { name: "Flutter", type: "image", styleClass: "flutterBrand" },
        { name: "TypeScript", type: "image", styleClass: "tsBrand" },
    ] satisfies Skill[],
};
