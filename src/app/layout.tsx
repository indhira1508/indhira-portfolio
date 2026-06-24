import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://indhira-a.dev"),
  title: "Indhira A — Backend Developer",
  description:
    "Backend Developer specializing in Python, Django, REST APIs, and MySQL. Building reliable, scalable server-side systems.",
  keywords: [
    "Indhira A",
    "Backend Developer",
    "Python Developer",
    "Django Developer",
    "REST API",
    "MySQL",
    "Coimbatore",
  ],
  authors: [{ name: "Indhira A" }],
  openGraph: {
    title: "Indhira A — Backend Developer",
    description:
      "Backend Developer specializing in Python, Django, REST APIs, and MySQL.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indhira A — Backend Developer",
    description:
      "Backend Developer specializing in Python, Django, REST APIs, and MySQL.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-bg text-ink antialiased bg-noise">
        {children}
      </body>
    </html>
  );
}
