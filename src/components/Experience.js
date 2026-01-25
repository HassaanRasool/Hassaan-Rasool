import Link from "next/link";
import React from "react";
import { Calendar, MapPin, ExternalLink, CheckCircle } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "H&H Solutions",
      role: "Front-end Developer",
      period: "August 2022 - Present",
      location: "Lahore, Pakistan (On-site)",
      description: "Leading the frontend development of high-impact web and mobile applications.",
      tech: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Firebase", "TypeScript"],
      achievements: [
        "Delivered 10+ production-grade projects with 100% satisfaction.",
        "Optimized app performance by 40% through code splitting and lazy loading.",
        "Architected scalable UI components used across multiple platforms."
      ]
    }
  ];

  const startYear = 2021; // Set your actual starting year here
 const currentYear = new Date().getFullYear();
 const yearsOfExperience = currentYear - startYear;
  
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white">
                Career <span className="text-gradient">Timeline</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                My professional evolution as a developer, dedicated to mastering the art of digital craftsmanship.
              </p>
            </div>
            
            <div className="p-8 glass-panel rounded-3xl border-primary/20 bg-primary/5">
              <div className="text-3xl font-bold text-primary mb-2">{yearsOfExperience}+ Years</div>
              <div className="text-slate-600 dark:text-slate-400 font-medium">Professional Experience</div>
            </div>
          </div>

          <div className="lg:w-2/3 space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-4 top-0 w-1 h-full bg-slate-200 dark:bg-slate-800 rounded-full group-hover:bg-primary/30 transition-colors" />
                
                <div className="pl-8 space-y-8 animate-fade-in-up">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-primary font-semibold">
                        {exp.company}
                        <ExternalLink size={14} />
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 uppercase tracking-wider">
                      {exp.period}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">Core Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map(t => (
                            <span key={t} className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="glass-panel rounded-2xl p-6 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Key Highlights</h4>
                      <ul className="space-y-4">
                        {exp.achievements.map((ach, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
