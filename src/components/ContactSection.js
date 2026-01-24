"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  // Load reCAPTCHA v3 safely
  useEffect(() => {
    if (!window.grecaptcha) return;
    window.grecaptcha.ready(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = await window.grecaptcha.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
        { action: "submit" }
      );

      if (!token) {
        toast.error("reCAPTCHA validation failed.");
        setLoading(false);
        return;
      }
      toast.success("Inquiry received. Expect a response briefly.");
      e.target.reset();
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    }
    setLoading(false);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Side: Support Context */}
        <div className="w-full lg:w-1/2 space-y-10 animate-fade-in-up">
           <div className="space-y-4">
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                Design <span className="text-gradient">Partnership</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-lg">
                I don&apos;t just execute; I strategize. Together, we can build a product that stands out in a crowded digital landscape.
              </p>
           </div>
           
           <div className="relative group max-w-md">
             <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className="relative glass-panel rounded-[3rem] overflow-hidden border-primary/20">
               <Image
                 src="/support.jpg"
                 alt="Customer Success"
                 width={600}
                 height={600}
                 className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
               />
             </div>
           </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 glass-panel p-8 lg:p-12 rounded-[3.5rem] relative animate-fade-in-up delay-200">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
          
          <div className="space-y-10">
             <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white underline decoration-primary/30 decoration-4 underline-offset-8">Project Brief</h3>
                <p className="text-slate-500 text-sm italic">Define your vision. We handle the rest.</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all dark:text-white"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Global Identity (Phone)"
                    required
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all dark:text-white"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Organization (Optional)"
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all dark:text-white"
                  />
                </div>

                <textarea
                  rows={5}
                  name="message"
                  placeholder="Tell us about the project goals, timeline, and scope..."
                  required
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all dark:text-white resize-none"
                ></textarea>

                <div className="flex items-center gap-4">
                   <input type="checkbox" id="consent" required className="accent-primary w-4 h-4" />
                   <label htmlFor="consent" className="text-xs text-slate-500 font-medium">I agree to the <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link></label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 text-lg bg-primary text-white font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/25 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Initiate Connection"}
                </button>
                
                <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest">
                  Secure Layer • High-Level Encryption
                </p>
             </form>
          </div>
        </div>
      </div>

      <ToastContainer
        position="bottom-center"
        autoClose={4000}
        theme="dark"
        className="rounded-2xl overflow-hidden"
      />
    </section>
  );
};

export default ContactSection;
