"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import { siteData } from "@/data/siteData";

const Contact = () => {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState("");
    const [isSending, setIsSending] = useState(false);

    const serviceID =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ??
        process.env.NEXT_PUBLIC_EMAILJS_SERVER_ID ??
        "";
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!serviceID || !templateID || !publicKey) {
            setStatus("EmailJS is not configured. Add the service ID, template ID, and public key to .env.local, then restart the dev server.");
            return;
        }
        if (!form.current) return;

        setIsSending(true);
        setStatus("");
        try {
            await emailjs.sendForm(serviceID, templateID, form.current, publicKey);
            setStatus(siteData.content.contactSuccessMessage);
            form.current.reset();
        } catch {
            setStatus(siteData.content.contactErrorMessage);
        } finally {
            setIsSending(false);
        }
    };

    const inputStyles = "w-full px-3 py-3 bg-white border dark:border-none rounded dark:bg-slate-600 caret-sky-400";
    const submitBtnStyles = "w-full sm:w-auto px-12 sm:px-20 py-3 bg-red-400 text-lg sm:text-xl hover:bg-sky-600 dark:hover:bg-red-400 font-semibold text-slate-200 dark:bg-sky-500 dark:hover:text-white border-none cursor-pointer rounded";

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-[1440px] mainBody mx-auto mb-12 sm:mb-20 gap-8 lg:gap-12 items-center dark:bg-transparent sectionDivider">
            <section id="contact" className="h-full w-full min-w-0 relative py-0 backdrop-blur contentWidth order-1">
                <h1 className="text-left text-3xl sm:text-4xl leading-tight mb-6 sm:mb-10 font-semibold headingClass dark:text-sky-400">
                    {siteData.content.contactHeading}
                </h1>
                <p className="text-left text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-medium text-[#332a43] dark:text-slate-200">
                    {siteData.content.contactIntro}
                </p>
                <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5 max-w-[600px] dark:text-slate-200 text-[#332a43]">
                    <div className="flex flex-col gap-2">
                        <label className="text-base font-medium" htmlFor="contact-name">Full Name</label>
                        <input id="contact-name" className={inputStyles} type="text" name="user_name" autoComplete="name" placeholder="Enter your full name" required />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-base font-medium" htmlFor="contact-email">Email</label>
                        <input id="contact-email" className={inputStyles} type="email" name="user_email" autoComplete="email" placeholder="Enter your email address" required />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-base font-medium" htmlFor="contact-message">Message</label>
                        <textarea id="contact-message" className={`${inputStyles} min-h-32`} name="message" rows={5} placeholder="Write your message" required />
                    </div>
                    <button type="submit" disabled={isSending} className={`${submitBtnStyles} disabled:cursor-wait disabled:opacity-60`}>
                        {isSending ? "Sending…" : "Send"}
                    </button>
                    <p role="status" aria-live="polite" className="min-h-6 text-center">{status}</p>
                </form>
            </section>
            <section aria-hidden="true" className="hidden md:flex w-full items-center justify-end order-2">
                <Image
                    className="relative w-full max-w-xl rounded-xl"
                    src={siteData.images.contact}
                    alt=""
                    width={600}
                    height={600}
                />
            </section>
        </div>
    );
};

export default Contact;
