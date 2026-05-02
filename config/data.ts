import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export const siteConfig = {
  name: "Alex Developer",
  title: "Frontend Software Engineer",
  email: "hello@alexdev.com",
  summary: "Engineering digital experiences with precision and passion. I build scalable, accessible, and performant web applications bridging the gap between elegant design and complex engineering.",
  socials: [
    { name: "GitHub", url: "https://github.com", icon: Github },
    { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
    { name: "Twitter", url: "https://twitter.com", icon: Twitter },
  ],
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    backend: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
    tools: ["Git", "Docker", "Figma", "AWS"]
  },
  projects: [
    {
      title: "FinTech Dashboard SaaS",
      description: "A high-performance financial analytics dashboard handling real-time data visualization with deep interactivity.",
      tech: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
      github: "#",
      live: "#",
      featured: true,
    },
    {
      title: "AI Prompt Marketplace",
      description: "A platform for creators to share and monetize AI prompts. Built with a serverless architecture and robust authentication.",
      tech: ["React", "Supabase", "Stripe", "Framer Motion"],
      github: "#",
      live: "#",
      featured: true,
    }
  ]
};