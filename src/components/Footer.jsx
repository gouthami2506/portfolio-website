import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';
import { getContactInfo } from '../utils/storage';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [contact, setContactInfo] = useState({
    github: "https://github.com/gouthami-macharla",
    linkedin: "https://linkedin.com/in/gouthami-macharla",
    email: "gouthami.macharla@gmail.com"
  });

  const loadData = () => {
    setContactInfo(getContactInfo());
  };

  useEffect(() => {
    loadData();
    window.addEventListener('contact_info_updated', loadData);
    return () => window.removeEventListener('contact_info_updated', loadData);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [];
  if (contact.github) socialLinks.push({ icon: <Github className="h-4.5 w-4.5" />, url: contact.github, label: "GitHub", hover: "hover:text-purple-500" });
  if (contact.linkedin) socialLinks.push({ icon: <Linkedin className="h-4.5 w-4.5" />, url: contact.linkedin, label: "LinkedIn", hover: "hover:text-indigo-500" });
  if (contact.email) socialLinks.push({ icon: <Mail className="h-4.5 w-4.5" />, url: `mailto:${contact.email}`, label: "Email", hover: "hover:text-pink-500" });

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/30 py-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 bg-gradient-to-tr from-purple-500 via-indigo-600 to-cyan-500 rounded-xl text-white shadow-md">
              <Code2 className="h-4.5 w-4.5" />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-slate-800 dark:text-white">
              Gouthami<span className="text-cyan-500 font-medium">.AIML</span>
            </span>
          </div>

          <div className="text-center md:text-left">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              &copy; {currentYear} Gouthami Macharla. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 leading-normal font-medium">
              B.Tech CSM (AIML) Student at Narsimha Reddy Engineering College
            </p>
          </div>

          {/* Socials & top anchor */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800/55 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 ${social.hover} shadow-sm transition-colors`}
                title={social.label}
              >
                {social.icon}
              </a>
            ))}

            <button
              onClick={handleScrollToTop}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
