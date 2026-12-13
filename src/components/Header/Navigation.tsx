"use client";
import Link from "next/link";
import Logo from "@components/Header/Logo";
import useTheme from "@components/hooks/useTheme";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import GithubCat from "@components/GithubCat/GithubCat";
import GithubCatDark from "@components/GithubCat/GithubCatDark";
import { siteData } from "@/data/siteData";

type NavProps = {
    href: string;
    title: string;
    className: string;
    onScroll: boolean;
    isButton: boolean;
};

export const CustomLink = (props: NavProps) => {
    const { href, title, className, isButton } = props;
    const handleScroll = (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
    ) => {
        e.preventDefault();
        const targetId = href.slice(1);
        const elem = document.getElementById(targetId);
        elem?.scrollIntoView({
            behavior: "smooth",
        });
    };
    return (
        <Link
            href={href}
            scroll={false}
            className={
                isButton
                    ? `${className}`
                    : `${className} relative navLinks  
                      dark:text-slate-200
            `
            }
            onClick={handleScroll}
        >
            {title}
        </Link>
    );
};
const Navigation = () => {
    const [mode, toggleMode, themeReady] = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            const isTop = window.scrollY < 45;
            setIsScrolled(!isTop);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <header
                className={`${
                    isScrolled ? "bg-white shadow-md dark:bg-[#332a43]" : ""
                } sticky top-0 z-30 navHeader max-[640px]:top-3 max-[640px]:mx-3 max-[640px]:rounded-2xl max-[640px]:border max-[640px]:border-slate-200/70 max-[640px]:bg-white/90 max-[640px]:shadow-lg max-[640px]:backdrop-blur-xl max-[640px]:dark:border-white/10 max-[640px]:dark:bg-[#332a43]/90`}
            >
                {(mode === "dark" && <GithubCatDark />) || <GithubCat />}

                <div className="flex flex-wrap justify-between gap-3 items-center pt-[15px] pb-[15px] px-4 sm:px-8 lg:px-[8rem] font-semibold text-[#332a43] text-lg contentWidth max-[640px]:flex-nowrap max-[640px]:py-2 max-[640px]:px-4">
                    <Logo />
                    <nav aria-label="Main navigation" className="hidden md:flex justify-between gap-3 sm:gap-6 md:gap-10 lg:gap-20">
                        <CustomLink
                            isButton={false}
                            href="#home"
                            className=""
                            title="Home"
                            onScroll={false}
                        />

                        <CustomLink
                            isButton={false}
                            href="#about"
                            className=""
                            title="About"
                            onScroll={false}
                        />

                        <CustomLink
                            isButton={false}
                            href="#portfolio"
                            className=""
                            title="Portfolio"
                            onScroll={false}
                        />
                    </nav>
                    <nav aria-label="Appearance and contact" className="hidden md:flex flex-row md:justify-stretch md:gap-10 sm:gap-5">
                            <CustomLink
                                isButton={true}
                                href="#contact"
                                className="bg-red-400 text-slate-200 rounded hover:bg-sky-600 dark:bg-sky-500 dark:hover:bg-red-400 dark:hover:text-white px-2"
                                title="Contact"
                                onScroll={false}
                            />
                        <button
                            type="button"
                            aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                            disabled={!themeReady}
                            onClick={() =>
                                toggleMode()
                            }
                            className="min-w-[18px] disabled:opacity-50"
                        >
                            {mode === "dark" ? (
                                <FontAwesomeIcon
                                    icon={faSun}
                                    className=" dark:text-slate-200 dark:hover:text-sky-400 "
                                />
                            ) : (
                                <FontAwesomeIcon
                                    icon={faMoon}
                                    className="dark:text-slate-200 text-[#332a43] hover:text-sky-600"
                                />
                            )}
                        </button>
                    </nav>
                    <div className="ml-auto flex items-center gap-1 md:hidden">
                        <button
                            type="button"
                            aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                            title={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                            disabled={!themeReady}
                            onClick={toggleMode}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#332a43] transition-colors hover:bg-red-400/10 hover:text-red-500 disabled:opacity-50 dark:text-slate-100 dark:hover:bg-sky-400/10 dark:hover:text-sky-400"
                        >
                            <FontAwesomeIcon icon={mode === "dark" ? faSun : faMoon} className="h-5 w-5" />
                        </button>
                        <Link
                            aria-label={siteData.socialProfiles.github.label}
                            href={siteData.socialProfiles.github.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#332a43] transition-colors hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
                        >
                            <FontAwesomeIcon icon={faGithub} className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navigation;
