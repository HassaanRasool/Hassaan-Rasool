import { Github, Instagram, Linkedin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import Link from "next/link";

const socials = [
  {
    icon: Instagram,
    href: "https://instagram.com/mr_mayur_nakum",
    label: "Instagram",
    color: "hover:text-pink-500",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/mayur-nakum-178777250",
    label: "LinkedIn",
    color: "hover:text-blue-600",
  },
  {
    icon: Github,
    href: "https://github.com/hassaanrasool",
    label: "GitHub",
    color: "hover:text-gray-800",
  },
  {
    icon: SiWhatsapp,
    href: "https://wa.me/+923289461014",
    label: "WhatsApp",
    color: "hover:text-green-500",
  }
];

const SocialsMenu = () => {
  return (
    <nav>
      <ul className="flex space-x-6 text-[20px] text-gray-600">
        {socials.map((social, index) => {
          const Icon = social.icon;
          return (
            <li key={index} className={`transition-transform duration-300 ${social.color} hover:scale-110`}>
              <Link href={social.href} target="_blank" aria-label={social.label}>
                <Icon className="w-6 h-6" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SocialsMenu;
