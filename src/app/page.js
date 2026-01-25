import { Download, Code, Smartphone } from "lucide-react";
import Image from "next/image";
import profileImg from "../../public/profile.jpg";
import Link from "next/link";
import Skils from "@/components/Skills";
import Experience from "@/components/Experience";
import ProjectBanner from "@/components/ProjectBanner";

export const metadata = {
  title: "Hassaan Rasool | FullStack Web Developer Portfolio",
  description:
    "FullStack Developer with expertise in React, Next.js, Javascript, React Ionic, and React Native. Passionate about building dynamic, responsive web and mobile applications. Skilled in integrating Firebase to deliver scalable and efficient backend solutions.",
  keywords: [
    "Frontend Web Developer",
    "React Developer",
    "Next.js Developer",
    "React Ionic Developer",
    "JavaScript Expert",
    "TypeScript Developer",
    "Web Application Developer",
    "UI/UX Developer",
    "Modern Web Development",
    "Responsive Web Design",
  ],
  robots: "index, follow",
  openGraph: {
    images: "https://i.ibb.co/JR9gd9Xk/image.png",
    title: "Hassaan Rasool | FullStack Web Developer Portfolio",
    description:
      "FullStack Developer with expertise in React, Next.js, TypeScript, React Ionic, and React Native. Passionate about building dynamic, responsive web and mobile applications. Skilled in integrating Firebase to deliver scalable and efficient backend solutions.",
  },
  twitter: {
    images: "https://i.ibb.co/JR9gd9Xk/image.png",
    title: "Hassaan Rasool | FullStack Web Developer Portfolio",
    description:
      "FullStack Developer with expertise in React, Next.js, TypeScript, React Ionic, and React Native. Passionate about building dynamic, responsive web and mobile applications. Skilled in integrating Firebase to deliver scalable and efficient backend solutions.",
  },
  viewport: "width=device-width, initial-scale=1.0",
  themeColor: "#000000",
};

const Home = () => {
  return (
    <main className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
            {/* Text Area */}
            <div className="text-center lg:text-left lg:w-3/5 space-y-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold animate-fade-in-up">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Available for new projects
                </div>

                <h1 className="text-5xl lg:text-8xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                  <span className="animate-fade-in-up block">Crafting Digital</span>
                  <span className="text-gradient animate-fade-in-up delay-200 block">Experiences</span>
                </h1>
              </div>

              <div className="space-y-8">
                <p className="text-slate-600 dark:text-slate-400 text-lg lg:text-2xl leading-relaxed max-w-2xl animate-fade-in-up delay-300">
                  Hi, I&apos;m <span className="text-slate-900 dark:text-white font-semibold underline decoration-primary/50 decoration-4 underline-offset-4">Hassaan Rasool</span>. 
                  A FullStack Developer dedicated to building high-performance, beautiful, and accessible web applications.
                </p>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-in-up delay-400">
                  {["Next.js", "React Native", "UI/UX", "Node.js"].map((tag) => (
                    <span key={tag} className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium shadow-sm hover:border-primary transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 animate-fade-in-up delay-500">
                <Link
                  href="/projects"
                  className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/25 flex items-center gap-2 text-lg"
                >
                  View My Work
                  <span className="text-xl">→</span>
                </Link>

                <Link
                  href="/contact"
                  className="px-8 py-4 glass-panel rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-lg"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative lg:w-2/5 animate-fade-in-up delay-300">
              <div className="relative w-72 md:w-96 h-72 md:h-96 mx-auto">
                {/* Geometric shapes background */}
                <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 scale-105 -z-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-blue-500/10 rounded-3xl -rotate-3 scale-105 -z-10 animate-pulse delay-700"></div>
                
                <div className="w-full h-full rounded-3xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative">
                  <Image
                    src={profileImg}
                    alt="Hassaan Rasool"
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 glass-panel p-4 rounded-2xl shadow-xl animate-bounce">
                  <Code className="text-primary w-6 h-6" />
                </div>
                <div className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-2xl shadow-xl animate-bounce delay-500">
                  <Smartphone className="text-blue-500 w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Sections with improved spacing */}
      <div className="space-y-32 pb-32">
        <Experience />
        <ProjectBanner />
        <Skils />
      </div>
    </main>
  );
};

export default Home;
