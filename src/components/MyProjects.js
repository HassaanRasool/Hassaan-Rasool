"use client";

import { projectData } from "@/data/projectData";
import Image from "next/image";
import React, { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const MyProjects = () => {
  const [expanded, setExpanded] = useState(
    projectData.map(() => false)
  );

  const toggleDescription = (index) => {
    setExpanded(prev => prev.map((val, i) => (i === index ? !val : val)));
  };

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {projectData.map((item, index) => (
          <div
            key={index}
            className="group relative flex flex-col animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl group-hover:shadow-2xl transition-all duration-500">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
                loading="lazy"
              />
              {/* Luxury Overlay */}
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6">
                {item.liveUrl && (
                  <Link
                    href={item.liveUrl}
                    target="_blank"
                    className="p-5 bg-white text-slate-900 rounded-full hover:scale-110 active:scale-95 transition-all shadow-2xl"
                  >
                    <ExternalLink size={24} />
                  </Link>
                )}
                {item.githubUrl && (
                  <Link
                    href={item.githubUrl}
                    target="_blank"
                    className="p-5 bg-slate-900 text-white rounded-full hover:scale-110 active:scale-95 transition-all shadow-2xl border border-white/10"
                  >
                    <Github size={24} />
                  </Link>
                )}
              </div>
            </div>

            <div className="pt-10 px-4 space-y-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                    Project {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.status}</span>
                </div>
              </div>

              <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 dark:text-white leading-tight group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed line-clamp-3">
                {expanded[index] ? item.description : `${item.description.slice(0, 150)}...`}
                {item.description.length > 150 && (
                   <button 
                     onClick={() => toggleDescription(index)}
                     className="text-primary font-bold ml-2 hover:underline"
                   >
                     {expanded[index] ? "Collapse Detail" : "Read Architecture"}
                   </button>
                )}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:border-primary transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Global GitHub CTA */}
      <div className="max-w-7xl mx-auto px-4 mt-32">
         <div className="glass-panel rounded-[3.5rem] p-12 lg:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="max-w-xl space-y-6 text-center lg:text-left">
               <h3 className="text-3xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">Continuous <span className="text-gradient">Evolution</span></h3>
               <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                 Explore my source architectures, community contributions, and experimental builds on GitHub. 
               </p>
            </div>
            <Link 
              href="https://github.com/hassaanrasool" 
              target="_blank"
              className="inline-flex items-center gap-4 px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2.5xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl"
            >
              <Github size={28} />
              Open Repositories
            </Link>
         </div>
      </div>
    </section>
  );
};

export default MyProjects;
