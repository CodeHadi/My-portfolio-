import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Abdul Hadi | Web Developer, Video Editor & AI Agent Builder";
const description =
  "Portfolio of Abdul Hadi, a web developer, video editor, and AI agent builder based in Karachi, Pakistan.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Abdul Hadi", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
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
