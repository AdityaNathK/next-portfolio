import styles from "./About.module.css";
import Image from "next/image";
import TechStackBadge from "@components/Body/TechBadge/TechStackBadge";
import {
    faHtml5,
    faCss3Alt,
    faJs,
    faReact,
    faSass,
} from "@fortawesome/free-brands-svg-icons";
import TechImageBadge from "@components/Body/TechBadge/TechImageBadge";

const About = () => {
    return (
        <section id="about" className="h-full mainBody mb-14 sm:mb-20 contentWidth">
            <h1
                className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass w-full dark:text-sky-400"
            >
                About Me
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-8 items-center">
                <div className="flex min-w-0 flex-col align-center">
                    <p
                        className="text-left text-base sm:text-lg md:text-xl leading-relaxed font-medium text-[#332a43] w-full dark:text-slate-200"
                    >
                        <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400"><b>I&apos;m</b></span> on a journey to refine my skills and make a mark in the digital world. 
                        <br />
                        <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400"><b>I</b></span> love to bring ideas to life through captivating interfaces.
                        <br /> 
                        <span className="text-sky-500 font-semibold text-slate-200 dark:text-red-400 dark:hover:bg-transparent hover:bg-transparent hover:text-red-400 dark:hover:text-sky-400">With a blend of artistic flair and technical expertise,</span>
                        <br />
                        <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400"><b>I
                            </b></span> specialize in crafting visually stunning and user-friendly App&apos;s &amp; websites. 
                        {/* with a solid foundation in HTML, CSS, and JavaScript, */}
                        {/* TypeScript and frameworks like React, Next, Tailwind, and SCSS.  */}
                        <br />
                        <span className="text-red-400 font-semibold text-slate-200 dark:text-sky-400 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400"><b>I&apos;m</b></span> eager to showcase my projects and demonstrate my potential.&nbsp;
                    </p>
                    <div className="flex flex-col mt-8 sm:mt-10 lg:mt-20 mb-8 sm:mb-10 gap-4 sm:gap-5">
                        <h3
                            className="text-3xl sm:text-4xl leading-tight font-semibold headingClass w-full dark:text-sky-400"
                        >
                            My Skill Stack
                        </h3>
                        <div className="flex flex-wrap gap-2 sm:gap-3 items-center min-w-0">
                            <TechStackBadge
                                isSocial={false}
                                tooltip="HTML"
                                iconSrc={faHtml5}
                                styleClass="htmlBrand"
                            />
                            <TechStackBadge
                                isSocial={false}
                                tooltip="CSS"
                                iconSrc={faCss3Alt}
                                styleClass="cssBrand"
                            />
                            <TechStackBadge
                                isSocial={false}
                                tooltip="JS"
                                iconSrc={faJs}
                                styleClass="jsBrand"
                            />
                            <TechStackBadge
                                isSocial={false}
                                tooltip="ReactJs"
                                iconSrc={faReact}
                                styleClass="reactBrand"
                            />
                            <TechStackBadge
                                isSocial={false}
                                tooltip="SCSS"
                                iconSrc={faSass}
                                styleClass="scssBrand"
                            />
                            <TechImageBadge
                                tooltip="NextJs"
                                styleClass="nextBrand"
                            />
                            <TechImageBadge
                                tooltip="Tailwind"
                                styleClass="tailwindBrand"
                            />
                            <TechImageBadge
                                tooltip="Flutter"
                                styleClass="flutterBrand"
                            />
                            <TechImageBadge
                                tooltip="TypeScript"
                                styleClass="tsBrand"
                            />
                        </div>
                    </div>
                </div>
                <section className="hidden lg:flex align-center w-full justify-end h-full">
                    <div className={`${styles.box} mx-auto lg:ml-auto`}>
                        <Image
                            className={styles.profileImage}
                            src="/assets/images/profile-image.png"
                            alt="Profile image"
                            width={800}
                            height={800}
                        />
                    </div>
                </section>
            </div>
        </section>
    );
};

export default About;
