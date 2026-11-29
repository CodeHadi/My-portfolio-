import "./globals.css";
import { profile } from "@/lib/data";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Abdul Hadi | Web Developer, Video Editor & AI Agent Builder";
const description =
  "Portfolio of Abdul Hadi: animated Next.js websites, video editing and AI agents for businesses.";

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Abdul Hadi", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <div className="relative z-10">{children}</div>
        <Footer />
      </body>
    </html>
  );
}