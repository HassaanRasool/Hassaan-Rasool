import { Star } from "lucide-react";
import React from "react";
import Marquee from "react-fast-marquee";

const Myplace = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Stack section */}
        <div className="glass-panel p-10 rounded-[3rem] space-y-8">
          <div className="space-y-2">
            <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Professional <span className="text-primary">DNA</span></h3>
            <p className="text-slate-600 dark:text-slate-400">The core principles that drive my technical decisions.</p>
          </div>
          
          <div className="space-y-4 pt-4">
             {[
               { items: ["Scalability", "Performance", "Security"], dir: "left" },
               { items: ["Accessibility", "Precision", "Impact"], dir: "right" },
               { items: ["Creativity", "Logic", "Growth"], dir: "left" }
             ].map((row, i) => (
               <Marquee key={i} speed={25 + i * 5} direction={row.dir} className="overflow-hidden">
                 <div className="flex gap-4 items-center pl-4">
                   {row.items.map(item => (
                     <div key={item} className="flex gap-4 items-center">
                        <div className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-2xl text-sm uppercase tracking-widest leading-none">
                          {item}
                        </div>
                        <Star className="text-primary w-4 h-4 fill-primary opacity-50" />
                     </div>
                   ))}
                 </div>
               </Marquee>
             ))}
          </div>
        </div>

        {/* Location Section */}
        <div className="glass-panel p-4 rounded-[3rem] relative overflow-hidden group min-h-[400px]">
          <div className="absolute top-8 left-8 z-10 glass-panel px-6 py-3 rounded-2xl">
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Base of Operations</div>
             <div className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
               Lahore, Pakistan
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
               </span>
             </div>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.6455615606856!2d74.33852657468307!3d31.53389338948956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904eec3c55df1%3A0x63f236815b92f003!2sServis%20House%2C%202%20Jail%20Rd%2C%20Main%20Gulberg%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1763447483418!5m2!1sen!2s"
            className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 rounded-[2.5rem]"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Myplace;
