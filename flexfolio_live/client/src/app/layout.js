import { AuthProvider } from "@/components/providers/AuthProvider";
import NextAuthProvider from "@/components/providers/NextAuthProvider";
import ToastProvider from "@/components/providers/ToastProvider";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  metadataBase: new URL("https://flexfolio.online"),

  title: {
    default: "Flexfolio - Free Online Portfolio Website Builder",
    template: "%s | Flexfolio",
  },

  description:
    "Build a stunning professional portfolio with Flexfolio. Explore beautiful portfolio templates for developers, designers, photographers, graphic designers, artists, writers, freelancers, students, and creative professionals. Customize your portfolio and showcase your work online.",

  keywords: [
    "portfolio builder",
    "online portfolio maker",
    "free portfolio website",
    "professional portfolio templates",
    "personal portfolio website",
    "developer portfolio",
    "designer portfolio",
    "photography portfolio",
    "graphic designer portfolio",
    "artist portfolio",
    "writer portfolio",
    "freelancer portfolio",
    "student portfolio",
    "creative portfolio",
    "portfolio website templates",
    "Flexfolio",
  ],

  openGraph: {
    title: "Flexfolio - Create Your Professional Portfolio Online",
    description:
      "Discover beautiful portfolio templates for developers, designers, photographers, artists, freelancers, students, and more. Build and showcase your work with Flexfolio.",
    url: "https://flexfolio.online",
    siteName: "Flexfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Flexfolio - Online Portfolio Builder",
    description:
      "Create a beautiful portfolio website and showcase your skills, projects, and creativity with Flexfolio.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextAuthProvider>
          <AuthProvider>
            <ToastProvider />
            {children}
          </AuthProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
