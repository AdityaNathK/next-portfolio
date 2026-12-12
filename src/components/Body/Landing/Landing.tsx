"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLinkedin,
    faGithub,
    faNpm,
} from "@fortawesome/free-brands-svg-icons";
import ScrollIndicator from "@components/ScrollIndicator/ScrollIndicator";
import { useEffect, useState } from "react";

const Landing = () => {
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
        <div
            id="home"
            className="flex flex-col justify-center relative min-h-[calc(100svh-5rem)] py-16 items-center mainBody contentWidth"
        >
            <section className="flex w-full max-w-5xl flex-col justify-between self-center relative md:-top-12 text-[#332a43] dark:text-slate-200">
                <div className="text-2xl my-2">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl text-center leading-tight">
                        Hi I&apos;m&nbsp;
                        <span className="px-2 bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">
                            Aditya Nath
                        </span>
                    </h1>
                </div>
                <br />
                <p className="text-base sm:text-xl md:text-2xl font-medium text-center lg:px-0 sm:px-8 md:px-16 lg:px-24 leading-relaxed">
                    <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">I</span> specialize in translating design concepts into functional
                    responsive websites with a focus on creating engaging and user-friendly web experiences
                    <br /><span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">I</span> am based in Australia 🇦🇺
                    <span></span>
                </p>
                <section aria-label="Social profiles" className="flex gap-5 w-full mt-10 md:mt-14 justify-center">
                    <Link aria-label="GitHub profile" href="https://github.com/AdityaNathK" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon
                            className={`w-6 h-6 p-2 bg-[#333] text-white hover:bg-white rounded-full ring-2 ring-white/70 shadow-lg hover:text-[#333]`}
                            icon={faGithub}
                        />
                    </Link>
                    <Link
                        aria-label="LinkedIn profile"
                        href="https://www.linkedin.com/in/aditya-nath-kalla/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FontAwesomeIcon
                            className={`w-6 h-6 p-2 bg-[#0072b1] text-white hover:bg-white rounded-full ring-2 ring-white/70 shadow-lg hover:text-[#0072b1]`}
                            icon={faLinkedin}
                        />
                    </Link>
                    <Link
                        aria-label="npm profile"
                        href="https://www.npmjs.com/~adityanath"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FontAwesomeIcon
                            className={`w-6 h-6 p-2 bg-[#cb3837] text-white hover:bg-white rounded-full ring-2 ring-white/70 shadow-lg hover:text-[#cb3837]`}
                            icon={faNpm}
                        />
                    </Link>
                </section>
            </section>
            {isScrolled ? (
                ""
            ) : (
                <a href="#about" aria-label="Scroll to About section" className="mt-8">
                    <ScrollIndicator />
                </a>
            )}
        </div>
    );
};

export default Landing;
