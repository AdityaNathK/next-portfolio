"use client";

import { useEffect, useState } from "react";

const CurrentYear = ({ fallbackYear }: { fallbackYear: number }) => {
    const [year, setYear] = useState(fallbackYear);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return <>{year}</>;
};

export default CurrentYear;
