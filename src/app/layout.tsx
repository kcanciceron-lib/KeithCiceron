import type { Metadata } from "next";
import { Anton, Poppins } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keith Ciceron | Software Developer",
  description: "Aspiring software developer passionate about building clean, user-friendly, and efficient digital experiences.",
  authors: [{ name: "Keith Czimonne Anderson Ciceron" }],
  keywords: [
    "Keith Ciceron",
    "Keith Czimonne Anderson Ciceron",
    "Software Developer",
    "Web Developer",
    "Manila IT",
    "Opoli Technology Intern",
  ],
  openGraph: {
    title: "Keith Ciceron | Software Developer",
    description: "Aspiring software developer passionate about building clean, user-friendly, and efficient digital experiences.",
    url: "https://keithciceron.vercel.app",
    siteName: "Keith Ciceron Portfolio",
    images: [
      {
        url: "/logo-highres.png",
        width: 512,
        height: 512,
        alt: "Keith Ciceron - KC Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Keith Ciceron | Software Developer",
    description: "Aspiring software developer passionate about building clean, user-friendly, and efficient digital experiences.",
    images: ["/logo-highres.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${anton.variable} ${poppins.variable} antialiased min-h-screen bg-background`}>
        {children}
      </body>
    </html>
  );
}
