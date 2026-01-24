import Link from "next/link";
import SocialsMenu from "./SocialsMenu";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              Hassaan<span className="text-primary">.</span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              Crafting exceptional digital experiences with a focus on modern web technologies and user-centric design.
            </p>
            <div className="flex space-x-4">
              <SocialsMenu />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "Projects", "About", "My Story", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services/Trust Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-6">Trust & Support</h3>
            <ul className="space-y-4">
              {["Testimonials", "FAQ", "Privacy Policy", "Resume"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Resume" ? "/HassaanResume.pdf" : `/${link.toLowerCase().replace(" ", "-")}`}
                    target={link === "Resume" ? "_blank" : "_self"}
                    className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="space-y-6">
            <h3 className="text-slate-900 dark:text-white font-bold mb-6">Let&apos;s Connect</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Have a project in mind? Let&apos;s discuss how we can work together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            &copy; {currentYear} Hassaan Rasool. All rights reserved.
          </p>
          <p className="text-slate-500 dark:text-slate-500 text-sm flex items-center gap-1">
            Made with <span className="text-red-500 animate-pulse text-lg">💜</span> by Hassaan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
