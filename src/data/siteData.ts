import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
    faCss3Alt,
    faGithub,
    faHtml5,
    faJs,
    faLinkedin,
    faNpm,
    faReact,
    faSass,
} from "@fortawesome/free-brands-svg-icons";

export type AboutSegment = {
    text: string;
    tone?: "primary" | "secondary";
    strong?: boolean;
};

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

export const siteData = {
    brand: {
        logoMark: "[AN]",
        pageTitle: "Aditya Nath | Portfolio",
        pageDescription: "Welcome to Aditya Nath's Portfolio",
    },
    content: {
        heroGreeting: "Hi I'm",
        aboutHeading: "About Me",
        skillsHeading: "My Skill Stack",
        portfolioHeading: "Portfolio",
        portfolioIntro:
            "In this portfolio, you'll find a collection of work that highlights my dedication to creating clean and intuitive user interfaces. These sample cards are placeholders for project details.",
        contactHeading: "Contact Me",
        contactIntro: "Don't be shy! Send me a message.",
        contactSuccessMessage: "Thanks! Your message has been sent. I'll get back to you soon.",
        contactErrorMessage: "Your message could not be sent. Please try again later. You can also reach me directly from LinkedIn or GitHub.",
        copyrightNotice: "All rights are reserved to",
    },
    person: {
        displayName: "Aditya Nath",
        fullName: "Aditya Nath Kalla",
        firstPersonSubject: "I",
        location: "Australia",
        locationEmoji: "🇦🇺",
        heroDescription:
            "specialize in translating design concepts into functional responsive websites with a focus on creating engaging and user-friendly web experiences",
        about: [
            [
                { text: "I'm", tone: "primary", strong: true },
                { text: " on a journey to refine my skills and make a mark in the digital world." },
            ],
            [
                { text: "I", tone: "primary", strong: true },
                { text: " love to bring ideas to life through captivating interfaces." },
            ],
            [
                { text: "With a blend of artistic flair and technical expertise,", tone: "secondary", strong: true },
            ],
            [
                { text: "I", tone: "primary", strong: true },
                { text: " specialize in crafting visually stunning and user-friendly apps and websites." },
            ],
            [
                { text: "I'm", tone: "primary", strong: true },
                { text: " eager to showcase my projects and demonstrate my potential." },
            ],
        ] satisfies AboutSegment[][],
    },
    images: {
        portrait: {
            src: "/assets/images/profile-image.png",
            alt: "Portrait of Aditya Nath Kalla",
        },
        contact: "/assets/images/mail.webp",
        grid: "/assets/images/grid.svg",
        techLogos: {
            html: "/assets/images/fa-html.svg",
            typescript: "/assets/images/fa-typescript.svg",
            next: "/assets/images/fa-next.svg",
            australiaFlag: "/assets/images/aus.svg",
            github: "/assets/images/fa-github.svg",
            linkedin: "/assets/images/fa-linkedin.svg",
        },
    },
    socialProfiles: {
        github: {
            id: "github",
            label: "GitHub profile",
            href: "https://github.com/AdityaNathK",
            icon: faGithub,
            landingClassName: "bg-[#333] text-white hover:bg-white hover:text-[#333]",
            footerClassName: "hover:bg-white hover:text-[#333]",
        },
        linkedin: {
            id: "linkedin",
            label: "LinkedIn profile",
            href: "https://www.linkedin.com/in/aditya-nath-kalla/",
            icon: faLinkedin,
            landingClassName: "bg-[#0072b1] text-white hover:bg-white hover:text-[#0072b1]",
            footerClassName: "hover:bg-white hover:text-[#0072b1]",
        },
        npm: {
            id: "npm",
            label: "npm profile",
            href: "https://www.npmjs.com/~adityanath",
            icon: faNpm,
            landingClassName: "bg-[#cb3837] text-white hover:bg-white hover:text-[#cb3837]",
            footerClassName: "hover:bg-white hover:text-[#cb3837]",
        },
    },
    projects: [
        {
            title: "Portfolio Website",
            description: "A responsive personal site presenting projects, skills, and contact details.",
            shortDescription: "Responsive portfolio for projects, skills, and contact details.",
            image: "/assets/images/anime.jpg",
            imageAlt: "Illustrated web developer working at a laptop",
            technologies: [
                { name: "Next.js", image: "/assets/images/fa-next.svg", lightImage: "/assets/images/fa-next-dark.svg" },
                { name: "TypeScript", image: "/assets/images/fa-typescript.svg", lightImage: "/assets/images/fa-typescript-dark.svg" },
                { name: "Tailwind CSS", image: "/assets/images/fa-tailwind.svg", lightImage: "/assets/images/fa-tailwind-dark.svg" },
            ],
            previewClassName: "from-sky-400 to-indigo-700",
            // Replace these example.com URLs with the real project links.
            links: {
                github: "https://example.com/github/portfolio-website",
                website: "https://example.com/portfolio-website",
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
            links: {},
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
            links: {},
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
            links: {},
        },
    ] as Project[],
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

export const socialProfiles = Object.values(siteData.socialProfiles);
