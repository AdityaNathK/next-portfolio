"use client";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ScrollIndicator from "@components/ScrollIndicator/ScrollIndicator";
import { useEffect, useState } from "react";
import { siteData, socialProfiles } from "@/data/siteData";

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
            className="flex flex-col justify-center relative min-h-[calc(100svh-5rem)] py-16 items-center mainBody contentWidth mb-12 sm:mb-20 sectionDivider"
        >
            <section className="flex w-full max-w-5xl flex-col justify-between self-center relative md:-top-12 text-[#332a43] dark:text-slate-200">
                <div className="mx-auto mb-4 flex h-44 w-44 items-center justify-center md:hidden">
                    <Image
                        src={siteData.images.portrait.src}
                        alt={siteData.images.portrait.alt}
                        width={240}
                        height={240}
                        priority
                        sizes="176px"
                        className="h-full w-full object-contain"
                    />
                </div>
                <div className="text-2xl my-2">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl text-center leading-tight">
                        {siteData.content.heroGreeting}&nbsp;
                        <span className="px-2 bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">
                            {siteData.person.displayName}
                        </span>
                    </h1>
                </div>
                <br />
                <p className="text-base sm:text-xl md:text-2xl font-medium text-center lg:px-0 sm:px-8 md:px-16 lg:px-24 leading-relaxed">
                    <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">{siteData.person.firstPersonSubject}</span> {siteData.person.heroDescription}
                    <br /><span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">{siteData.person.firstPersonSubject}</span> am based in {siteData.person.location} {siteData.person.locationEmoji}
                    <span></span>
                </p>
                <section aria-label="Social profiles" className="flex gap-5 w-full mt-10 md:mt-14 justify-center">
                    {socialProfiles.map((profile) => (
                        <Link
                            key={profile.id}
                            aria-label={profile.label}
                            href={profile.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FontAwesomeIcon
                                className={`w-6 h-6 p-2 rounded-full ring-2 ring-white/70 shadow-lg ${profile.landingClassName}`}
                                icon={profile.icon}
                            />
                        </Link>
                    ))}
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
