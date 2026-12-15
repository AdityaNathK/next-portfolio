import {
    faGithub,
    faLinkedin,
    faNpm,
} from "@fortawesome/free-brands-svg-icons";

export type AboutSegment = {
    text: string;
    tone?: "primary" | "secondary";
    strong?: boolean;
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
};

export const socialProfiles = Object.values(siteData.socialProfiles);
