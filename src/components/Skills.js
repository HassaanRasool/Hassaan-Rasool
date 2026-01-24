import React from "react";
import {
  Code,
  Palette,
  Database,
  Users,
  Zap,
  Smartphone,
  Globe,
  Shield,
} from "lucide-react";

const Skils = () => {
  const skillCategories = [
    {
      icon: Palette,
      title: "Web Design",
      skills: ["UI/UX", "Mobile First", "Design Systems", "Tailwind"],
      gradient: "from-purple-500 to-indigo-600",
    },
    {
      icon: Code,
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "State Mgmt"],
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      icon: Database,
      title: "Backend",
      skills: ["Node.js", "Firebase", "MongoDB", "Auth"],
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: Users,
      title: "Soft Skills",
      skills: ["Leadership", "Agile", "Communication", "Problem Solving"],
      gradient: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white animate-fade-in-up">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto animate-fade-in-up delay-100">
            A specialized toolkit focused on building high-performance products with modern architectural patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group glass-panel rounded-3xl p-8 hover:scale-[1.02] transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${category.gradient} flex items-center justify-center mb-8 shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                {category.title}
              </h3>
              
              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-sm font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Expertise Section */}
        <div className="mt-24 glass-panel rounded-[2.5rem] p-8 lg:p-16 border-dashed animate-fade-in-up delay-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
                Beyond the <span className="text-primary">Dashboard</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                I focus on the entire product lifecycle—from user discovery and high-fidelity prototyping to 
                deployment orchestration and performance monitoring.
              </p>
              <div className="flex flex-wrap gap-4">
                {["CI/CD", "SEO Opt", "Cloud Native", "Accessibility"].map(item => (
                  <div key={item} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               {[
                 { icon: Smartphone, label: "Performance", value: "99+" },
                 { icon: Globe, label: "Accessibility", value: "100" },
                 { icon: Zap, label: "Efficiency", value: "Opt" },
                 { icon: Shield, label: "Security", value: "Safe" }
               ].map((item, idx) => (
                 <div key={idx} className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
                    <item.icon className="w-6 h-6 text-primary mb-3" />
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{item.value}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest">{item.label}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skils;
