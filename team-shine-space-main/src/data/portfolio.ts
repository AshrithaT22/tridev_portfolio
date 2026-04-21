export const teamInfo = {
  name: "TriForce Dev",
  tagline: "Three Minds. One Vision. Infinite Possibilities.",
  intro: "We are a passionate trio of developers crafting modern digital experiences. From sleek web apps to robust backends, we turn ideas into production-ready products.",
  mission: "Our mission is to build software that is not only functional but beautifully designed. We believe in clean code, user-centric design, and pushing the boundaries of what's possible on the web.",
};

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  skills: string[];
  github: string;
  linkedin: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Jahnavi",
    role: "Frontend Engineer",
    bio: "Pixel-perfect UI enthusiast with a love for animation and accessibility.",
    avatar: "dev1",
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Wireframing"],
    github: "",
    linkedin: "",
  },
  {
    name: "Ruchitha",
    role: "Full-Stack Developer",
    bio: "Bridging the gap between frontend and backend. Passionate about API design, databases, and seamless user experiences.",
    avatar: "dev2",
    skills: ["Node.js", "PostgreSQL", "React", "Docker", "AWS"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Ash",
    role: "Backend & DevOps",
    bio: "Infrastructure nerd who loves automation. Building scalable systems and CI/CD pipelines that let the team ship fast.",
    avatar: "dev3",
    skills: ["Python", "Docker", "Redis"],
    github: "https://github.com/AshrithaT22",
    linkedin: "https://www.linkedin.com/in/tashritha?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    title: "SLV Hospital Website",
    description: "A real-time responsive website for a local business.",
    tech: ["React", "TypeScript", "D3.js", "WebSocket"],
    link: "https://hospital-website-iota.vercel.app/",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    title: "ShopFlow E-Commerce",
    description: "Modern headless e-commerce platform with blazing fast load times, Stripe integration, and admin CMS.",
    tech: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
    link: "https://hospital-website-iota.vercel.app/",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    title: "DevConnect Social",
    description: "A developer-focused social platform for sharing code snippets, articles, and collaborating on open source projects.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    link: "https://hospital-website-iota.vercel.app/",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    title: "TaskHive PM Tool",
    description: "Agile project management tool with Kanban boards, sprint planning, and real-time collaboration features.",
    tech: ["React", "Go", "Redis", "Docker"],
    link: "https://hospital-website-iota.vercel.app/",
    gradient: "from-accent/10 to-primary/20",
  },
];

export const combinedSkills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 88 },
  { name: "Python", level: 82 },
  { name: "PostgreSQL / MongoDB", level: 85 },
  { name: "Docker / Kubernetes", level: 78 },
  { name: "AWS / Cloud", level: 80 },
  { name: "UI/UX Design", level: 75 },
];
