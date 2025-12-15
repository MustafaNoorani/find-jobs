import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// Using Inter as a free alternative to Neue Haas Grotesk Display Pro
// Inter is very similar and available for free via Google Fonts
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-neue-haas",
  display: "swap",
});

// Geist Mono font (keeping for code/monospace)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// FIXED metadata format
export const metadata = {
  title: "FindJobs - Your Job Search Companion",
  description:
    "FindJobs helps you discover new opportunities, explore career paths, and apply to jobs with ease. Search smarter and take the next step in your career.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={[
          inter.variable,
          geistMono.variable,
          "antialiased",
        ].join(" ")}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
