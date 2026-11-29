import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";

export const profile = {
  name: "Abdul Hadi",
  roles: ["Web Developer", "Video Editor", "AI Agent Builder"],
  intro:
    "I build fast, animated websites, edit engaging videos and create AI agents that save businesses time.",
  email: "a.hadi4420386@gmail.com",
  // Vercel par live hone ke baad yahan apna asli link likho
  siteUrl: "https://your-portfolio.vercel.app",
};

export const about = {
  paragraphs: [
    "I am a Mass Communication student who codes. That mix helps me build websites that look great, tell a clear story and actually bring clients.",
    "I work with Next.js, Tailwind CSS and Framer Motion for the web, edit videos for creators and brands, and I am building AI agents that automate repetitive work.",
  ],
  facts: [
    { label: "Based in", value: "Karachi, Pakistan" },
    { label: "Studying", value: "BS Mass Communication, University of Karachi" },
    { label: "Status", value: "Open for client work" },
  ],
};

export const skills = [
  "HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS",
  "Framer Motion", "Python", "Git & GitHub", "Video Editing", "AI Agents",
];

export const projects = [
  {
    title: "Sora Smart Home",
    category: "Company Website",
    text: "A fully animated website for a home automation company with a video hero slider, services, projects and contact pages.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "https://sora-smart-home.vercel.app",
    image: "",
  },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/CodeHadi", icon: FaGithub, color: "#6e5494" },
  { name: "LinkedIn", href: "https://linkedin.com/in/abdulhadi-profile", icon: FaLinkedinIn, color: "#0A66C2" },
  { name: "YouTube", href: "https://youtube.com/@imhadiofficial", icon: FaYoutube, color: "#FF0000" },
  { name: "X", href: "https://x.com/your_handle", icon: FaXTwitter, color: "#444444" },
];