import styles from "./About.module.css";
import Image from "next/image";
import { siteData } from "@/data/siteData";

const About = () => {
    return (
        <section id="about" className="mainBody mb-12 sm:mb-20 contentWidth sectionDivider">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(220px,320px)] gap-8 lg:gap-12 items-center">
                <div className="min-w-0">
                    <h1 className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-8 font-semibold headingClass dark:text-sky-400">
                        {siteData.content.aboutHeading}
                    </h1>
                    <p className="text-left text-base sm:text-lg md:text-xl leading-relaxed font-medium text-[#332a43] dark:text-slate-200">
                        {siteData.person.about.map((line, index) => (
                            <span key={index}>
                                {line.map((segment, segmentIndex) => {
                                    const toneClass =
                                        segment.tone === "primary"
                                            ? "text-red-400 dark:text-sky-400 hover:text-sky-400 dark:hover:text-red-400"
                                            : segment.tone === "secondary"
                                              ? "text-sky-600 dark:text-red-400 hover:text-red-400 dark:hover:text-sky-400"
                                              : "";
                                    const text = segment.strong ? (
                                        <strong>{segment.text}</strong>
                                    ) : (
                                        segment.text
                                    );
                                    return toneClass ? (
                                        <span key={segmentIndex} className={`${toneClass} font-semibold`}>
                                            {text}
                                        </span>
                                    ) : (
                                        <span key={segmentIndex}>{text}</span>
                                    );
                                })}
                                {index < siteData.person.about.length - 1 && <br />}
                            </span>
                        ))}
                    </p>
                </div>
                <div className="hidden md:flex justify-center md:justify-end">
                    <div className={styles.box}>
                        <Image
                            className={styles.profileImage}
                            src={siteData.images.portrait.src}
                            alt={siteData.images.portrait.alt}
                            width={600}
                            height={600}
                            sizes="(min-width: 1024px) 320px, 250px"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
