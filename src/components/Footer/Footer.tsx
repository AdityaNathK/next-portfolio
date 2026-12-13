import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import CurrentYear from "./CurrentYear";
import { siteData, socialProfiles } from "@/data/siteData";

const Footer = () => {
    return (
        <section className="relative z-10 py-10 px-4 sm:px-10 lg:px-36 bg-[#232338] dark:bg-transparent mt-5 w-full text-base sm:text-lg font-semibold text-slate-200">
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-between contentWidth">
                <p className="min-w-0 flex-1 text-center sm:text-left text-base sm:text-lg leading-relaxed">
                    Copyright © <CurrentYear fallbackYear={new Date().getFullYear()} />. {siteData.content.copyrightNotice}{" "}
                    <span className="inline-block max-w-full px-1 sm:px-2 bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:bg-transparent hover:bg-transparent hover:text-sky-600 dark:hover:text-red-400">
                        {siteData.person.fullName}
                    </span>
                </p>
                <section aria-label="Social profiles" className="flex shrink-0 gap-2">
                    {socialProfiles.map((profile) => (
                        <Link
                            key={profile.id}
                            aria-label={profile.label}
                            href={profile.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 ${profile.footerClassName}`}
                        >
                            <FontAwesomeIcon className="h-5 w-5" icon={profile.icon} />
                        </Link>
                    ))}
                </section>
            </div>
        </section>
    );
};

export default Footer;
