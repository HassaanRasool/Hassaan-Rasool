"use client";

import { projectData } from "@/data/projectData";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const ProjectBanner = () => {
  const featuredProjects = projectData.slice(0, 3);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-slate-50 dark:bg-slate-900/10 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white">
              Selected <span className="text-gradient">Work</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              A curated collection of digital products where design meets functionality, focused on solving real-world challenges.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all"
          >
            Explore Portfolio <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group glass-panel rounded-[2rem] overflow-hidden hover:scale-[1.02] transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    className="p-3 bg-white rounded-full text-slate-900 hover:scale-110 transition-transform"
                  >
                    <ExternalLink size={20} />
                  </Link>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    className="p-3 bg-slate-900 rounded-full text-white hover:scale-110 transition-transform"
                  >
                    <Github size={20} />
                  </Link>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                   <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                     {project.status}
                   </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-20 glass-panel rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
          <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-6">
            Ready to bring your idea to life?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            From architecture to deployment, I am here to help you build something remarkable.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-5 bg-primary text-white rounded-2xl font-bold shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all text-lg"
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectBanner;
