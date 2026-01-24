import MyProjects from "@/components/MyProjects";
import { Code, Sparkles, Zap, Shield, Lock, ArrowRight } from "lucide-react";
import Link from 'next/link';

export const metadata = {
  title: "Projects | Hassaan - FullStack Developer",
  description:
    "Explore projects developed by Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  keywords: [
    "Web Development Projects",
    "Frontend Projects",
    "React Projects",
    "Next.js Portfolio",
    "FullStack Developer Projects",
    "JavaScript Projects",
    "TypeScript Projects",
    "UI/UX Development",
    "Modern Web Applications",
    "Responsive Websites",
  ],
  robots: "index, follow",
  openGraph: {
    images: "https://i.ibb.co/C5QRJzQF/image.png",
    title: "Projects | Hassaan - FullStack Developer",
    description:
      "Explore projects developed by Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  },
  twitter: {
    images: "https://i.ibb.co/C5QRJzQF/image.png",
    title: "Projects | Hassaan - FullStack Developer",
    description:
      "Explore projects developed by Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  },
  themeColor: "#000000",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};


const startYear = 2021;
const currentYear = new Date().getFullYear();
const yearsOfExperience = currentYear - startYear;

const Projects = () => {
  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 relative">
      {/* Hero Section */}
      <section className="mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-20 animate-fade-in-up">
            <div className="max-w-3xl space-y-6">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                 Portfolio
               </div>
               <h1 className="text-5xl lg:text-8xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                 Creative <span className="text-gradient">Output</span>
               </h1>
               <p className="text-slate-600 dark:text-slate-400 text-xl border-l-4 border-primary pl-6">
                 Designing and architecting high-performance digital products for half a decade. Every project is a synthesis of strategy and craft.
               </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full lg:w-auto">
               {[
                 { label: "Completed", value: "10+", icon: Sparkles },
                 { label: "Technologies", value: "8+", icon: Zap },
                 { label: "Experience", value: `${yearsOfExperience}+ Yrs`, icon: Code }
               ].map((stat, i) => (
                 <div key={i} className="glass-panel p-6 rounded-3xl text-center min-w-[140px]">
                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-3" />
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">{stat.label}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Component */}
      <div className="mb-32">
        <MyProjects />
      </div>

      {/* Professional Context */}
      <section className="max-w-7xl mx-auto">
        <div className="glass-panel rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="flex flex-col lg:flex-row gap-16 items-start">
             <div className="lg:w-2/5 space-y-6">
               <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white">Professional <span className="text-primary">Stewardship</span></h2>
               <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                 While many projects are publicly listed, others remain private due to competitive strategy and data sensitivity. 
               </p>
               <Link href="/contact" className="inline-flex items-center gap-2 font-bold text-primary group">
                 Discuss Case Studies <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
               </Link>
             </div>

             <div className="lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Lock, title: "Confidentiality", desc: "Protecting proprietary algorithms and sensitive business logic." },
                  { icon: Shield, title: "Security", desc: "Strict adherence to enterprise-level security protocols for private data." },
                  { icon: Code, title: "Complexity", desc: "Orchestrating intricate backends that require deep context to evaluate." },
                  { icon: Zap, title: "Active Dev", desc: "Leading-edge products currently in stealth or active development phase." }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-3">
                     <item.icon className="w-6 h-6 text-primary" />
                     <h3 className="font-bold text-slate-900 dark:text-white underline decoration-primary/20">{item.title}</h3>
                     <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;
