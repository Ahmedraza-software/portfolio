import type { User } from "@/types/user.types";

export const USER: User = {
  firstName: "Ahmad",
  lastName: "Raza",
  displayName: "Ahmad",
  username: "ahmedraza",
  gender: "male",
  pronouns: "he/him",
  bio: "Software Engineer | Building elegant solutions with modern web technologies",
  flipSentences: [
    "Software Engineer",
    "Full-Stack Developer",
    "Building Scalable Solutions",
  ],
  address: "Pakistan",
  phoneNumber: "", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "ZW5ncmFobWVkc29mdEBnbWFpbC5jb20=", // base64 encoded for engrahmedsoft@gmail.com
  website: "https://ahmedraza.dev",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Freelance",
      website: "https://ahmedraza.dev",
    },
  ],
  experiences: [
    {
      title: "Software Engineer",
      company: "Nizron",
      website: "https://nizron.com/",
      startDate: "July 2025",
      endDate: "Present",
      description: [
        "Building scalable software solutions with modern technologies",
        "Collaborating with cross-functional teams to deliver high-quality products",
      ],
    },
    {
      title: "Backend Developer - Django Intern",
      company: "DAWOODPROUD",
      website: "https://www.dawoodproud.com/",
      startDate: "June 2024",
      endDate: "September 2024",
      description: [
        "Designed and developed complete backend infrastructure for social media platform using Django and Django REST Framework",
        "Implemented multi-user access controls, payment integrations, and subscription management systems",
        "Developed scalable solutions for handling user queries and automated support workflow processes",
        "Created secure authentication and authorization mechanisms for enterprise-level applications",
      ],
    },
  ],
  about: `
- **Software Engineer** with expertise in building scalable, user-centric web applications
- Skilled in **React**, **Next.js**, **TypeScript**, **Node.js**, and modern frontend technologies
- Passionate about creating elegant, performant solutions with clean code and intuitive user experiences
- Building innovative projects with cutting-edge technologies
`,
  avatar: "/dp.jpg",
  ogImage: "https://ahmedraza.dev/api/og",
  namePronunciationUrl: "",
  timeZone: "Asia/Karachi",
  keywords: [
    "ahmad",
    "ahmedraza",
    "software engineer",
    "full stack developer",
    "react developer",
    "next.js developer",
    "typescript developer",
  ],
  dateCreated: "2024-01-01", // YYYY-MM-DD
};
