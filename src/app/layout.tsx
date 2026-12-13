import "@/styles/globals.css";
import { siteData } from "@/data/siteData";

export const metadata = {
    title: siteData.brand.pageTitle,
    description: siteData.brand.pageDescription,
};

export default function RootLayout({
    // Layouts must accept a children prop.
    // This will be populated with nested layouts or pages
    children,
}: {
    children: React.ReactNode;
}) {
    const siteStyles = {
        "--site-grid-image": `url("${siteData.images.grid}")`,
    } as React.CSSProperties;

    return (
        <html lang="en">
            <body className="rajdhani-regular" style={siteStyles}>{children}</body>
        </html>
    );
}
