import {
  Code2,
  GraduationCap,
  Layers,
  PenTool,
  Server,
  Award,
  TestTube,
  Bug,
  Bot,
  Palette,
} from "lucide-react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiMysql,
  SiFirebase,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiSupabase,
  SiCanva,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbBrandAdobePhotoshop } from "react-icons/tb";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
] as const;

export const ABOUT_HIGHLIGHTS = [
  { icon: GraduationCap, title: "BS Information Technology", desc: "San Sebastian College – Recoletos Manila" },
  { icon: Award, title: "Dean's Lister", desc: "Academic honors & recognition" },
  { icon: Code2, title: "Software Development", desc: "Building efficient desktop & system logic" },
  { icon: Layers, title: "Web Development", desc: "Creating modern, responsive web apps" },
  { icon: PenTool, title: "UI/UX Design", desc: "User-centered design in Figma" },
  { icon: Server, title: "Database Management", desc: "Structuring databases with MySQL" },
];

export const SKILLS = [
  {
    name: "Frontend",
    dotColor: "#61DAFB",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ]
  },
  {
    name: "Backend",
    dotColor: "#3ECF8E",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "REST API", icon: TbApi, color: "#3ECF8E" },
    ]
  },
  {
    name: "Database",
    dotColor: "#FFCA28",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ]
  },
  {
    name: "Design",
    dotColor: "#EC4899",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Photoshop", icon: TbBrandAdobePhotoshop, color: "#31A8FF" },
      { name: "Canva", icon: SiCanva, color: "#00C4CC" },
    ]
  },
  {
    name: "Tools & DevOps",
    dotColor: "#EB5E28",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FAFAFA" },
      { name: "Vercel", icon: SiVercel, color: "#FAFAFA" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
    ]
  },
  {
    name: "Additional Skills",
    dotColor: "#A3A3A3",
    skills: [
      { name: "QA Testing", icon: TestTube, color: "#A3A3A3" },
      { name: "Debugging", icon: Bug, color: "#FF5722" },
      { name: "AI-assisted Dev", icon: Bot, color: "#9C27B0" },
      { name: "UI/UX Design", icon: Palette, color: "#EC4899" },
    ]
  }
];

export const EXPERIENCE = [
  {
    role: "Dev Assistant",
    company: "Opoli Technology Inc.",
    period: "Sep 2022 — Dec 2025",
    image: "/images/ojt/opoli-bounty.jpg",
    points: [
      "Performed manual testing on web and mobile applications.",
      "Identified bugs, functional defects, and usability issues.",
      "Created detailed bug reports with clear reproduction steps.",
      "Assisted quality assurance processes across releases.",
    ],
  },
  {
    role: "Freelance Photo & Video Editor",
    company: "Self-Employed",
    period: "Jan 2023 — Apr 2024",
    image: "/images/profile/keith3.jpeg",
    points: [
      "Edited social media content for multiple platforms.",
      "Produced marketing visuals and digital media.",
      "Enhanced photos and videos through post-production.",
      "Improved overall digital media quality and consistency.",
    ],
  },
];

export const EDUCATION = [
  {
    school: "San Sebastian College – Recoletos Manila",
    detail: "BS Information Technology",
    period: "2023 — Present",
    badge: "Dean's Lister",
  },
  {
    school: "The Lady Mediatrix Institute Inc.",
    detail: "STEM",
    period: "2020 — 2023",
    badge: "With High Honors",
  },
  {
    school: "Recto Memorial National High School",
    detail: "Junior High School",
    period: "2019 — 2020",
    badge: "With Honors",
  },
];

export const TRAININGS = [
  { title: "JPCS Leadership Trainee Workshop", role: "Delegate", date: "Jan 2026" },
  { title: "DEVCON Hackathon", role: "Participant", date: "Oct 2025" },
  { title: "RADENTA: Harnessing the Power of AWS", role: "Delegate", date: "Sep 2025" },
  { title: "RADENTA: Practical Uses of Artificial Intelligence", role: "Delegate", date: "Aug 2025" },
];

export const PROJECTS = [
  {
    title: "SSCRecoletos Connect",
    description:
      "An outcome-based monitoring and evaluation portal for outreach satisfaction surveys at San Sebastian College – Recoletos Manila. Features custom form building, emoji-based rating metrics, responses logging, and visual analytics dashboards.",
    image: "/images/projects/connect-dashboard.png",
    tech: ["React", "TypeScript", "Tailwind CSS", "Shadcn UI", "Supabase", "Vite"],
    demo: "https://connect-outreach-joy.lovable.app/",
    github: "#",
    shots: [
      "/images/projects/connect-dashboard.png",
      "/images/projects/connect-analytics.png",
      "/images/projects/connect-survey.png",
      "/images/projects/connect-responses.png",
      "/images/projects/connect-builder.png",
    ],
  },
  {
    title: "WEB BASED LIBRARY MANAGEMENT SYSTEM",
    description:
      "A customized school library database portal for San Sebastian College Recoletos featuring user authentication, active book loan checkouts, and student/librarian user management tables.",
    image: "/images/projects/library-login.png",
    tech: ["Tailwind CSS", "CSS", "Java", "MySQL", "PHP", "NodeJS"],
    demo: "#",
    github: "#",
    shots: [
      "/images/projects/library-login.png",
      "/images/projects/library-dashboard.png",
      "/images/projects/library-management.png",
      "/images/projects/library-users.png",
    ],
  },
  {
    title: "Portfolio Website",
    description:
      "A premium, animated personal portfolio with scroll-triggered reveals, glassmorphism, and a fully responsive layout.",
    image: "/images/projects/portfolio-hero.png",
    tech: ["React", "Framer Motion", "Tailwind", "UI/UX"],
    demo: "#",
    github: "#",
    shots: [
      "/images/projects/portfolio-hero.png",
      "/images/projects/portfolio-about.png",
    ],
  },
];

export const OJT_PHOTOS = [
  { src: "/images/ojt/ojt-1.jpg", caption: "IT support setup at Legasynch office" },
  { src: "/images/ojt/ojt-2.jpg", caption: "LMS review portal system verification" },
  { src: "/images/ojt/ojt-3.jpg", caption: "Review software and hardware maintenance" },
];

export const GALLERY_PHOTOS = [
  { src: "/images/profile/keith-white-shirt.jpg", caption: "Keith — portrait" },
  { src: "/images/profile/keith-brown-shirt.jpg", caption: "Keith — classic" },
  { src: "/images/profile/keith3.jpeg", caption: "Keith — outfit" },
  { src: "/images/profile/keith4.jpeg", caption: "Keith — pose" },
  { src: "/images/profile/keith5.jpeg", caption: "Keith — candid" },
];

export const SOCIALS = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/keith.ciceron" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/mon.czii" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@keith_ciceron" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/keith-ciceron" },
  { id: "gmail", label: "Email", url: "mailto:ciceronkeith4@gmail.com" },
] as const;

export const CONTACT = {
  email: "ciceronkeith4@gmail.com",
  phone: "+63 9944933136",
  location: "San Miguel, Manila",
};
