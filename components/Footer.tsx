import React from 'react';
import { Rss, Linkedin, Instagram, Github, Youtube } from 'lucide-react';

const socialMedia = {
  blog: "https://hereandnowai.com/blog",
  linkedin: "https://www.linkedin.com/company/hereandnowai/",
  instagram: "https://instagram.com/hereandnow_ai",
  github: "https://github.com/hereandnowai",
  x: "https://x.com/hereandnow_ai",
  youtube: "https://youtube.com/@hereandnow_ai"
};

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );

const socialLinks = [
    { name: 'Blog', href: socialMedia.blog, icon: Rss },
    { name: 'LinkedIn', href: socialMedia.linkedin, icon: Linkedin },
    { name: 'Instagram', href: socialMedia.instagram, icon: Instagram },
    { name: 'GitHub', href: socialMedia.github, icon: Github },
    { name: 'X', href: socialMedia.x, icon: XIcon },
    { name: 'YouTube', href: socialMedia.youtube, icon: Youtube },
];


export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary border-t border-slate-800 mt-auto py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
        <div className="flex justify-center space-x-6 mb-4">
            {socialLinks.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand-primary transition-colors">
                    <span className="sr-only">{name}</span>
                    <Icon className="h-6 w-6" />
                </a>
            ))}
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} HERE AND NOW AI - Artificial Intelligence Research Institute.
        </p>
        <p className="text-xs italic text-slate-500 mt-2">"designed with passion for innovation"</p>
      </div>
    </footer>
  );
};