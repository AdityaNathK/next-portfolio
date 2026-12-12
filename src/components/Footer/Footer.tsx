import {
    faGithub,
    faLinkedin,
    faNpm,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const Footer = () => {
    return (
        <section className="py-10 px-4 sm:px-10 lg:px-36 bg-[#232338] dark:bg-transparent mt-5 w-full text-xl font-semibold z-10 text-slate-200">
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-between contentWidth">
                <p className="w-full text-center sm:text-left text-base sm:text-xl">
                    Copyright © 2023. All rights are reserved to <span className="px-2 bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">
                            Aditya Nath Kalla
                        </span>
                </p>
                <section className="flex gap-5 align-left">
                    <Link aria-label="GitHub profile" href="https://github.com/AdityaNathK" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon
                            className={` px-2 py-2 hover:bg-white rounded-[50%] hover:text-[#333]`}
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
                            className={` px-2 py-2 hover:bg-white rounded-[50%] hover:text-[#0072b1]`}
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
                            className={`px-2 py-2 hover:bg-white rounded-[50%] hover:text-[#cb3837]`}
                            icon={faNpm}
                        />
                    </Link>
                </section>
            </div>
        </section>
    );
};

export default Footer;
