import "@/styles/globals.css";
import "@/styles/gradient-background.css";
import { siteData } from "@/data/siteData";
import PwaRegister from "@/components/PwaRegister";

export const metadata = {
    title: siteData.brand.pageTitle,
    description: siteData.brand.pageDescription,
    themeColor: "#232338",
    manifest: "/manifest.json",
    icons: {
        icon: [
            { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/icons/icon-180.png", sizes: "180x180", type: "image/png" }],
    },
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
            <body className="rajdhani-regular" style={siteStyles}>
                {children}
                <PwaRegister />
            </body>
        </html>
    );
}
