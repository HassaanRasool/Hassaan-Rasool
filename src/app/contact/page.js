import { Mail, MapPin, Clock, Send, MessageCircle, Contact2Icon } from "lucide-react";
import profileImg from "../../../public/profile.jpg";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: "Contact | Hassaan Rasool - FullStack Developer",
  description:
    "Get in touch with Hassaan Rasool for web development projects, collaborations, and professional FullStack solutions.",
  keywords: [
    "Contact Hassaan Rasool",
    "Hire FullStack Developer",
    "React Developer Contact",
    "Next.js Developer Contact",
    "Web Developer Consultation",
    "Hire FullStack Developer",
    "Freelance Web Developer",
    "Work with Hassaan",
    "JavaScript Developer for Hire",
  ],
  robots: "index, follow",
  openGraph: {
    images: "https://i.ibb.co/20FD61NY/image.png",
    title: "Contact | Hassaan Rasool - FullStack Developer",
    description:
      "Get in touch with Hassaan Rasool for web development projects, collaborations, and professional frontend and fullStack solutions.",
  },
  twitter: {
    images: "https://i.ibb.co/20FD61NY/image.png",
    title: "Contact | Hassaan Rasool - FullStack Developer",
    description:
      "Get in touch with Hassaan Rasool for web development projects, collaborations, and professional frontend and fullStack solutions.",
  },
  themeColor: "#000000",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};


const features = [
  "Quick Response",
  "Free Consultation",
  "Flexible & Transparent Pricing",
  "Reliable & Efficient Delivery",
  "Custom Frontend Solutions",
];

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "muhammadhassaanrasool@gmail.com",
    href: "mailto:muhammadhassaanrasool@gmail.com",
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lahore, Pakistan",
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Clock,
    label: "Availability",
    value: "Open to React, Next.js & full-stack frontend projects",
    bgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    icon: Contact2Icon, // You can use a WhatsApp-specific icon if available
    label: "WhatsApp/Phone",
    value: "+92 328 9461014",
    href: "https://wa.me/923289461014", // WhatsApp direct link
    bgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
];

const Contact = () => {
  return (
    <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <section className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 mb-24">
          {/* Text Section */}
          <div className="lg:w-3/5 text-center lg:text-left space-y-10">
            <div className="space-y-4">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold animate-fade-in-up">
                 Available for projects
               </div>
               <h1 className="text-5xl lg:text-8xl font-display font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                 Let&apos;s Build <span className="text-gradient">Together</span>
               </h1>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-xl lg:text-2xl leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in-up delay-200 border-l-4 border-primary pl-6">
              I&apos;m currently open to new collaborations. If you have a project in mind, 
              <span className="text-primary font-semibold"> let&apos;s make it happen.</span>
            </p>

            {/* Features Row */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-in-up delay-300">
              {features.map((feature, index) => (
                <span key={index} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-500 tracking-wide shadow-sm uppercase">
                  {feature}
                </span>
              ))}
            </div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in-up delay-400">
               {contactItems.map((item, index) => {
                 const Icon = item.icon;
                 return (
                   <Link
                     key={index}
                     href={item.href || "#"}
                     className="glass-panel p-6 rounded-[2.5rem] flex items-center gap-6 hover:scale-105 transition-all text-left"
                   >
                     <div className={`w-14 h-14 rounded-2xl ${item.bgColor} dark:bg-slate-800/50 flex items-center justify-center shrink-0`}>
                        <Icon className={`w-6 h-6 ${item.iconColor}`} />
                     </div>
                     <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[150px]">{item.value}</div>
                     </div>
                   </Link>
                 );
               })}
            </div>
          </div>

          {/* Profile Section */}
          <div className="relative lg:w-2/5 animate-fade-in-up delay-300">
            <div className="relative w-72 md:w-96 h-72 md:h-96 mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-6 scale-105 -z-10 animate-pulse" />
              <div className="w-full h-full rounded-[3rem] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative">
                <Image
                  src={profileImg}
                  alt="Hassaan Rasool"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Form Placeholder / CTA */}
        <section className="animate-fade-in-up delay-500 mb-20">
           <div className="glass-panel rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
             <div className="max-w-2xl mx-auto space-y-8">
               <MessageCircle className="w-12 h-12 text-primary mx-auto" />
               <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">
                 Start a Conversation
               </h2>
               <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                 Whether it&apos;s a quick question or a complex project proposal, 
                 I &apos;m here to hear from you.
               </p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center">
                 <Link href="mailto:muhammadhassaanrasool@gmail.com" className="px-10 py-5 bg-primary text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/25 lg:text-lg">
                    Send Email
                 </Link>
                 <Link href="/faq" className="px-10 py-5 glass-panel rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all lg:text-lg">
                    View FAQ
                 </Link>
               </div>
             </div>
           </div>
        </section>

        <ContactSection />
      </div>
    </main>
  );
};

export default Contact;
