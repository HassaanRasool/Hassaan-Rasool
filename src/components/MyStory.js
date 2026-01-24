import React from "react";
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Rocket,
  Heart,
  Star,
} from "lucide-react";

const MyStory = () => {
  const storyTimeline = [
    {
      year: "2020",
      title: "The Spark",
      description: "Landed in the tech ecosystem with a obsession for digital architecture. Mastered HTML, CSS, and the fundamentals of JavaScript.",
      icon: BookOpen,
      gradient: "from-purple-500 to-indigo-600",
    },
    {
      year: "2021",
      title: "Architecture",
      description: "Shifted focus to React and state management. Built multiple scalable applications to bridge the gap between design and functionality.",
      icon: GraduationCap,
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      year: "2022",
      title: "Corporate Entry",
      description: "Joined H&H Solutions. Rapidly promoted from Intern to Junior Developer, leading key frontend initiatives using Next.js and Ionic.",
      icon: Briefcase,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      year: "2023",
      title: "Senior Lead",
      description: "Appointed as Senior Developer. Orchestrated complex system migrations, performance optimizations, and mentored junior specialists.",
      icon: Rocket,
      gradient: "from-orange-500 to-amber-600",
    },
    {
      year: "2024",
      title: "Independence",
      description: "Launching independent consulting. Focusing on delivering high-end, efficient, and innovative web solutions for global clients.",
      icon: Star,
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-4xl lg:text-7xl font-display font-bold text-slate-900 dark:text-white animate-fade-in-up">
            Our <span className="text-gradient">Heritage</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg lg:text-xl max-w-2xl mx-auto animate-fade-in-up delay-200">
            A linear progression of skill, dedication, and technical evolution.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden lg:block" />

          <div className="space-y-24">
            {storyTimeline.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex flex-col lg:flex-row items-center gap-12 lg:gap-24 animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Content Side */}
                <div className={`flex-1 w-full ${index % 2 === 0 ? "lg:text-right order-2 lg:order-1" : "lg:text-left order-2"}`}>
                  <div className="glass-panel p-8 rounded-[2.5rem] hover:scale-[1.02] transition-all duration-300">
                    <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-linear-to-r ${item.gradient} text-white text-xs font-bold mb-6`}>
                      {item.year}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">{item.description}</p>
                  </div>
                </div>

                {/* Icon Hub */}
                <div className="relative z-10 order-1 lg:order-2">
                  <div className={`w-20 h-20 rounded-3xl bg-linear-to-br ${item.gradient} flex items-center justify-center shadow-2xl shadow-primary/20 border-4 border-white dark:border-slate-900 rotate-6 group-hover:rotate-0 transition-transform duration-500`}>
                    <item.icon className="w-10 h-10 text-white -rotate-6 group-hover:rotate-0 transition-transform duration-500" />
                  </div>
                </div>

                {/* Spacer / Empty Side */}
                <div className="flex-1 lg:block hidden order-3"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing High-Trust CTA */}
        <div className="mt-32 glass-panel rounded-[4rem] p-12 lg:p-20 text-center relative overflow-hidden animate-fade-in-up delay-500">
           <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
           <div className="max-w-3xl mx-auto space-y-10">
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-primary/10 rounded-full text-primary font-bold animate-bounce">
                <Heart size={20} className="fill-primary" />
                Driven by Innovation
              </div>
              <h3 className="text-3xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                Every line of code is a step towards greatness.
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                I am not just building websites; I am architecting digital futures. 
                Ready to contribute to your success story.
              </p>
              <div className="pt-6">
                <a href="/contact" className="px-12 py-5 bg-primary text-white rounded-2xl font-bold text-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                  Let&apos;s Evolve Together
                </a>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default MyStory;
