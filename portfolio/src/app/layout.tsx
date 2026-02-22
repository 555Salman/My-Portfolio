import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://salman-portfolio.vercel.app"),
  title: "Mumeen Mohamed Salman | Software Engineer",
  description:
    "Portfolio of Mumeen Mohamed Salman — a passionate Software Engineer building scalable & smart solutions with Python, React, TypeScript, FastAPI, and more.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Python",
    "FastAPI",
    "TypeScript",
    "Portfolio",
    "Mumeen Mohamed Salman",
  ],
  authors: [{ name: "Mumeen Mohamed Salman" }],
  openGraph: {
    title: "Mumeen Mohamed Salman | Software Engineer",
    description:
      "Passionate Software Engineer building scalable & smart solutions.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/profile.jpeg", width: 400, height: 400, alt: "Mumeen Mohamed Salman" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumeen Mohamed Salman | Software Engineer",
    description:
      "Passionate Software Engineer building scalable & smart solutions.",
    images: ["/profile.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (theme === 'dark' || (!theme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <PageLoader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
