import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { PiReadCvLogoFill } from "react-icons/pi";

export const social_links = [
  {
    name: "Email",
    url: "mailto:engrahmedsoft@gmail.com",
    icon: IoMdMail,
  },
  {
    name: "Github",
    url: "https://github.com/Ahmedraza-software",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ahmedrazaaa/",
    icon: FaLinkedin,
  },
  {
    name: "Resume",
    url: "/resume.pdf",
    icon: PiReadCvLogoFill,
  },
];

export const skillsCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Vue", "Angular", "TailwindCSS", "Shadcn", "Framer Motion"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "FastAPI", "Django", "Flask", "Python", "REST APIs"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "Firebase"],
  },
  {
    category: "Tools & Others",
    skills: ["TypeScript", "Redux", "Prisma", "Docker", "C++"],
  },
];

export const skills = [
  "React",
  "Next.js",
  "Vue",
  "Angular",
  "TailwindCSS",
  "Typescript",
  "Node.js",
  "Redux",
  "Prisma",
  "Firebase",
  "MongoDB",
  "Docker",
  "C++",
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "Supabase",
  "PostgreSQL",
  "MySQL",
  "Shadcn",
  "Framer Motion",
];

export const projectData = [
  {
    id: 1,
    name: "MyChat",
    git: "https://github.com/Ahmedraza-software/chat-frontend",
    status: "📦 Completed",
    live: "https://chat-frontend-k463-ahmedraza-softwares-projects.vercel.app/",
    about: [
      "Designed and developed a real-time chat application using FastAPI WebSockets and React, enabling instant bi-directional communication between users with low latency.",
      "Implemented features including user authentication, real-time messaging, online/offline presence, and message delivery updates, ensuring a responsive and scalable chat experience.",
    ],
    tags: ["FastAPI", "WebSockets", "React", "JavaScript", "RealTime", "JWT", "PostgreSQL", "Async", "FullStack", "Supabase", "Python"],
  },
];
