import styles from "./About.module.css";
import Image from "next/image";

const About = () => {
    return (
        <section id="about" className="mainBody mb-16 contentWidth">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(220px,320px)] gap-8 lg:gap-12 items-center">
                <div className="min-w-0">
                    <h1 className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-8 font-semibold headingClass dark:text-sky-400">
                        About Me
                    </h1>
                    <p className="text-left text-base sm:text-lg md:text-xl leading-relaxed font-medium text-[#332a43] dark:text-slate-200">
                       <span className="text-red-400 font-semibold dark:text-sky-400 hover:text-sky-400 dark:hover:text-red-400">I&apos;m</span> on a journey to refine my skills and make a mark in the digital world.
                        <br />
                        
                        <span className="text-red-400 font-semibold dark:text-sky-400 hover:text-sky-400 dark:hover:text-red-400">I</span> love to bring ideas to life through captivating interfaces.
                        <br />
                        <span className="text-sky-600 font-semibold dark:text-red-400 hover:text-red-400 dark:hover:text-sky-400">With a blend of artistic flair and technical expertise,</span>
                        <br />
                        <span className="text-red-400 font-semibold dark:text-sky-400 hover:text-sky-400 dark:hover:text-red-400">I</span> specialize in crafting visually stunning and user-friendly apps and websites.
                        <br />
                        <span className="text-red-400 font-semibold dark:text-sky-400 hover:text-sky-400 dark:hover:text-red-400">I&apos;m</span> eager to showcase my projects and demonstrate my potential.
                    </p>
                </div>
                <div className="hidden md:flex justify-center md:justify-end">
                    <div className={styles.box}>
                        <Image
                            className={styles.profileImage}
                            src="/assets/images/profile-image.png"
                            alt="Portrait of Aditya Nath"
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
