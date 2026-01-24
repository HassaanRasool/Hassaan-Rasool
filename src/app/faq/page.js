"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQPage = () => {
  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "A typical web development project takes 2-6 weeks depending on complexity. Small marketing sites might be faster, while complex SaaS dashboards take more time."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Yes, I offer monthly maintenance packages to ensure your application stays up-to-date, secure, and performant."
    },
    {
      question: "Which technologies do you specialize in?",
      answer: "I specialize in the MERN stack (MongoDB, Express, React, Node) and Next.js. I also build mobile apps using React Native."
    },
    {
      question: "How do we handle payments?",
      answer: "I usually work with a 50% upfront deposit and 50% upon completion. For larger projects, we can set up milestone-based payments."
    }
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <HelpCircle className="w-12 h-12 text-primary mx-auto mb-6" />
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 dark:text-white">
            Common <span className="text-gradient">Questions</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Find answers to commonly asked questions about my workflow, pricing, and expertise.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel rounded-3xl overflow-hidden animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 text-primary">
                  {openIdx === idx ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openIdx === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="p-8 pt-0 text-slate-600 dark:text-slate-400 leading-relaxed text-lg border-t border-slate-100 dark:border-slate-800">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 glass-panel rounded-3xl text-center border-dashed">
           <p className="text-slate-600 dark:text-slate-400">
             Still have questions? <a href="/contact" className="text-primary font-bold hover:underline">Get in touch</a> and I&apos;ll get back to you within 24 hours.
           </p>
        </div>
      </div>
    </main>
  );
};

export default FAQPage;
