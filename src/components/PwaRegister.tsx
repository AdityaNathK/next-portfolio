"use client";

import { useEffect } from "react";

const PwaRegister = () => {
    useEffect(() => {
        if (!("serviceWorker" in navigator)) return;

        if (process.env.NODE_ENV !== "production") {
            const cleanDevelopmentWorker = async () => {
                const appWorkerUrl = new URL("/sw.js", window.location.origin).href;
                const registrations = await navigator.serviceWorker.getRegistrations();
                const appRegistrations = registrations.filter((registration) =>
                    [registration.active, registration.installing, registration.waiting].some(
                        (worker) => worker?.scriptURL === appWorkerUrl
                    )
                );

                await Promise.all(appRegistrations.map((registration) => registration.unregister()));
                const cacheNames = await caches.keys();
                await Promise.all(
                    cacheNames
                        .filter((name) => name.startsWith("aditya-portfolio-"))
                        .map((name) => caches.delete(name))
                );
            };

            void cleanDevelopmentWorker().catch((error: unknown) => {
                console.warn("Could not clear the portfolio service worker in development:", error);
            });
            return;
        }

        navigator.serviceWorker
            .register("/sw.js", { scope: "/" })
            .catch((error: unknown) => {
                console.error("Service worker registration failed:", error);
            });
    }, []);

    return null;
};

export default PwaRegister;
