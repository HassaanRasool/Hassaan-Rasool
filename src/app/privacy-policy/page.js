"use client";

import { ShieldCheck } from "lucide-react";

const PrivacyPage = () => {
  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-6" />
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 dark:text-white">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Last updated: January 2026
          </p>
        </div>

        <div className="glass-panel rounded-[2rem] p-8 lg:p-12 space-y-10 prose prose-slate dark:prose-invert max-w-none">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">1. Introduction</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Welcome to the portfolio website of Hassaan Rasool. Your privacy is important to me. This policy explains how I handle any information you provide through my contact forms or website interactions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">2. Information Collection</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I only collect personal information when you voluntarily provide it through the contact form (e.g., name, email, project details). This information is solely used to communicate with you regarding your inquiry.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">3. Cookies</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              We use the minimum necessary cookies to ensure the website functions correctly and to analyze basic traffic patterns via Vercel Analytics. These are not used for targeted advertising.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">4. Data Security</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I take reasonable measures to protect your information. Your contact form submissions are processed through secure channels.
            </p>
          </section>

          <section className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-10">
            <p className="text-sm text-slate-500 italic text-center">
              If you have any questions about this policy, please reach out via the contact page.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPage;
