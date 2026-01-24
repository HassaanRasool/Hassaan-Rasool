"use client";

import { MessageSquare, Star, Quote } from "lucide-react";

const TestimonialsPage = () => {
  const testimonials = [
    {
      name: "Alex Thompson",
      role: "CTO, TechFlow",
      content: "Hassaan delivered a high-performance dashboard that exceeded our expectations. His attention to detail and React expertise is remarkable.",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    {
      name: "Sarah Chen",
      role: "Founder, Bloom SEO",
      content: "The mobile app Hassaan built for us is fast, intuitive, and looks stunning. He's a great communicator and a true professional.",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      name: "James Wilson",
      role: "Product Manager, Apex Solutions",
      content: "Working with Hassaan was a breeze. He understood our complex requirements and turned them into a seamless user experience.",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James"
    }
  ];

  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
            Trust
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 dark:text-white">
            Client <span className="text-gradient">Feedback</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Real experiences from people I've collaborated with to build impactful digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-panel rounded-[2rem] p-8 relative animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
              <div className="absolute top-8 right-8 opacity-10">
                <Quote size={40} className="text-primary" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-slate-700 dark:text-slate-300 mb-8 italic leading-relaxed">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-primary/20" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 glass-panel rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="max-w-2xl mx-auto space-y-8">
             <MessageSquare className="w-12 h-12 text-primary mx-auto" />
             <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
               Be my next success story.
             </h2>
             <p className="text-slate-600 dark:text-slate-400 text-lg">
               I am always looking for new challenges and exciting projects to work on. 
               Let's build something amazing together.
             </p>
             <a href="/contact" className="inline-block px-10 py-5 bg-primary text-white rounded-2xl font-bold shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all text-lg">
               Get Started Today
             </a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TestimonialsPage;
