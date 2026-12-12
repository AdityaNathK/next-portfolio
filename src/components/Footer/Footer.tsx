import {
    faGithub,
    faLinkedin,
    faNpm,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import CurrentYear from "./CurrentYear";

const Footer = () => {
    return (
        <section className="relative z-10 py-10 px-4 sm:px-10 lg:px-36 bg-[#232338] dark:bg-transparent mt-5 w-full text-base sm:text-lg font-semibold text-slate-200">
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-between contentWidth">
                <p className="min-w-0 flex-1 text-center sm:text-left text-base sm:text-lg leading-relaxed">
                    Copyright © <CurrentYear fallbackYear={new Date().getFullYear()} />. All rights are reserved to{" "}
                    <span className="inline-block max-w-full px-1 sm:px-2 bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">
                        Aditya Nath Kalla
                    </span>
                </p>
                <section aria-label="Social profiles" className="flex shrink-0 gap-2">
                    <Link aria-label="GitHub profile" href="https://github.com/AdityaNathK" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white hover:text-[#333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400">
                        <FontAwesomeIcon className="h-5 w-5" icon={faGithub} />
                    </Link>
                    <Link
                        aria-label="LinkedIn profile"
                        href="https://www.linkedin.com/in/aditya-nath-kalla/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white hover:text-[#0072b1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                    >
                        <FontAwesomeIcon className="h-5 w-5" icon={faLinkedin} />
                    </Link>
                    <Link
                        aria-label="npm profile"
                        href="https://www.npmjs.com/~adityanath"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white hover:text-[#cb3837] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                    >
                        <FontAwesomeIcon className="h-5 w-5" icon={faNpm} />
                    </Link>
                </section>
            </div>
        </section>
    );
};

export default Footer;
