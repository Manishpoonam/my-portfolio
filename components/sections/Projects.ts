import { siteConfig } from "@/config/data";
import FadeUp from "../animations/FadeUp";
import { GlassCard } from "../ui/GlassCard";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section className="py-32 container mx-auto px-4">
      <FadeUp>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
        <p className="text-neutral-400 mb-16 max-w-2xl text-lg">
          A selection of projects that showcase my technical abilities, problem-solving mindset, and focus on delivering high-quality user experiences.
        </p>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {siteConfig.projects.map((project, index) => (
          <FadeUp key={project.title} delay={index * 0.1}>
            <GlassCard className="group h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-neutral-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-neutral-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-4 pt-4 border-t border-white/10 mt-auto">
                <a href={project.github} className="flex items-center text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                  <Github className="w-4 h-4 mr-2" /> Code
                </a>
                <a href={project.live} className="flex items-center text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                </a>
              </div>
            </GlassCard>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}