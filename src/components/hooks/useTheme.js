"use client";
import { useEffect, useState } from "react";

/** @returns {["light" | "dark", () => void, boolean]} */
const useTheme = () => {
    const [mode, setMode] = useState("light");
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;
        const initialTheme =
            savedTheme === "dark" || savedTheme === "light"
                ? savedTheme
                : systemPrefersDark
                  ? "dark"
                  : "light";

        setMode(initialTheme);
        document.documentElement.classList.toggle("dark", initialTheme === "dark");
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (!isReady) return;
        window.localStorage.setItem("theme", mode);
        document.documentElement.classList.toggle("dark", mode === "dark");
    }, [isReady, mode]);

    const toggleMode = () => setMode((prevMode) => prevMode === "light" ? "dark" : "light");

    return [mode, toggleMode, isReady];
};

export default useTheme;
