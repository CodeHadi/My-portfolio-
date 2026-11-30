import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";

export const profile = {
  name: "Abdul Hadi",
  roles: ["Web Developer", "Video Editor", "AI Agent Builder"],
  intro:
    "I build responsive websites, edit videos, and create AI agents to help businesses work more efficiently.",
  email: "a.hadi4420386@gmail.com",
};

export const about = {
  paragraphs: [
    "I am a Mass Communication student who enjoys building for the web. My studies shape how I think about clear messaging, while development lets me bring those ideas to life.",
    "I build websites with Next.js, Tailwind CSS and Framer Motion, edit videos, and explore AI agents that can make repetitive work easier.",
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
    text: "A website for a home automation company, with an animated video hero and dedicated service, project, and contact sections.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "https://sora-smart-home.vercel.app",
    image: "",
  },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/CodeHadi", icon: FaGithub, color: "#6e5494" },
  { name: "LinkedIn", href: "https://linkedin.com/in/abdulhadi-profile", icon: FaLinkedinIn, color: "#0A66C2" },
  { name: "YouTube", href: "https://youtube.com/@imhadiofficial", icon: FaYoutube, color: "#FF0000" },
  { name: "X", href: "https://x.com/hadi4420386", icon: FaXTwitter, color: "#444444" },
];
