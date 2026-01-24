import Experience from "@/components/Experience";
import Myplace from "@/components/Myplace";
import { User, Target, Heart, Award } from "lucide-react";

export const metadata = {
  title: "About | Hassaan - FullStack Developer",
  description:
    "Learn more about Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  keywords: [
    "About Hassaan",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Web Development Journey",
    "JavaScript Developer",
    "UI/UX Developer",
    "Software Engineer",
    "Modern Web Technologies",
  ],
  robots: "index, follow",
  openGraph: {
    images: "https://i.ibb.co/SwV3FCz9/image.png",
    title: "About | Hassaan - FullStack Developer",
    description:
      "Learn more about Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  },
  twitter: {
    images: "https://i.ibb.co/SwV3FCz9/image.png",
    title: "About | Hassaan - FullStack Developer",
    description:
      "Learn more about Hassaan, a FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  },
  themeColor: "#000000",
};


export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7c3aed",
};

const About = () => {
  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-5xl lg:text-8xl font-display font-bold text-slate-900 dark:text-white animate-fade-in-up">
              The <span className="text-gradient">Developer</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto animate-fade-in-up delay-200 border-l-4 border-primary pl-6">
              I blend technical precision with creative vision to build products that people love to use. 
              <span className="text-primary font-semibold"> Every pixel counts.</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: User, title: "Passionate", color: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-600", desc: "Deeply committed to crafting exceptional user experiences." },
              { icon: Target, title: "Strategic", color: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600", desc: "Every project is a roadmap to achieving measurable success." },
              { icon: Heart, title: "Intuitive", color: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-600", desc: "Prioritizing human-centric design in every technical decision." },
              { icon: Award, title: "Quality", color: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-600", desc: "Maintaining the highest standards in performance and code." }
            ].map((card, i) => (
              <div key={i} className="glass-panel rounded-3xl p-8 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${300 + i * 100}ms` }}>
                <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center mb-6`}>
                  <card.icon className={`w-6 h-6 ${card.text}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission Statement */}
        <section className="relative glass-panel rounded-[3rem] p-12 lg:p-20 overflow-hidden animate-fade-in-up delay-700">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
           <div className="text-center max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Our Mission</h2>
              <p className="text-2xl lg:text-3xl text-slate-700 dark:text-slate-300 font-medium leading-tight">
                To build <span className="text-primary underline decoration-primary/30 underline-offset-8">scalable, world-class</span> digital solutions that empower businesses and delight users across the globe.
              </p>
           </div>
        </section>
      </div>

      <div className="mt-32 space-y-32">
        <Myplace />
        <Experience />
      </div>
    </main>
  );
};

export default About;
