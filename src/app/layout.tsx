import "@/styles/globals.css";

export const metadata = {
    title: "Aditya Nath | Portfolio",
    description: "Welcome to Aditya Nath's Portfolio",
};

export default function RootLayout({
    // Layouts must accept a children prop.
    // This will be populated with nested layouts or pages
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="rajdhani-regular">{children}</body>
        </html>
    );
}
