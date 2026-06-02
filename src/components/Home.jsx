import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowDown, ChevronRight, Brain, Cpu, Database, Network } from 'lucide-react';
import { getPersonalInfo, getContactInfo } from '../utils/storage';

export default function Home() {
  const [personal, setPersonalInfo] = useState({
    name: "Gouthami Macharla",
    titles: ["Artificial Intelligence & Machine Learning Student"],
    tagline: "Available for Projects & Collaborations",
    hudText: "AIML NODE : ENG-2",
    profileImage: ""
  });
  const [contact, setContactInfo] = useState({
    github: "https://github.com/gouthami-macharla",
    linkedin: "https://linkedin.com/in/gouthami-macharla",
    email: "gouthami.macharla@gmail.com"
  });

  const [textIndex, setTextIndex] = useState(0);
  const [subTitle, setSubTitle] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const TYPING_SPEED = 80;
  const DELETING_SPEED = 40;
  const DELAY_BETWEEN_WORDS = 2200;

  const loadData = () => {
    setPersonalInfo(getPersonalInfo());
    setContactInfo(getContactInfo());
  };

  useEffect(() => {
    loadData();
    window.addEventListener('personal_info_updated', loadData);
    window.addEventListener('contact_info_updated', loadData);
    return () => {
      window.removeEventListener('personal_info_updated', loadData);
      window.removeEventListener('contact_info_updated', loadData);
    };
  }, []);

  useEffect(() => {
    if (!personal.titles || personal.titles.length === 0) return;
    
    let timer;
    const currentWord = personal.titles[textIndex] || '';

    if (isDeleting) {
      timer = setTimeout(() => {
        setSubTitle(currentWord.substring(0, subTitle.length - 1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setSubTitle(currentWord.substring(0, subTitle.length + 1));
      }, TYPING_SPEED);
    }

    if (!isDeleting && subTitle === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), DELAY_BETWEEN_WORDS);
    } else if (isDeleting && subTitle === '') {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % personal.titles.length);
    }

    return () => clearTimeout(timer);
  }, [subTitle, isDeleting, textIndex, personal.titles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-mesh">
      
      {/* Dynamic Background Icons */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25 dark:opacity-35">
        <div className="absolute top-1/4 left-10 lg:left-24 animate-float">
          <Brain className="h-16 w-16 text-purple-500/80 animate-pulse-slow" />
        </div>
        <div className="absolute top-1/3 right-10 lg:right-24 animate-float" style={{ animationDelay: '1.8s' }}>
          <Cpu className="h-14 w-14 text-cyan-400/80 animate-spin-slow" />
        </div>
        <div className="absolute bottom-1/4 left-1/4 animate-float" style={{ animationDelay: '3.2s' }}>
          <Database className="h-12 w-12 text-pink-500/80" />
        </div>
        <div className="absolute bottom-1/3 right-1/4 animate-float" style={{ animationDelay: '4.8s' }}>
          <Network className="h-20 w-20 text-indigo-500/60" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {personal.tagline && (
              <div className="inline-flex items-center space-x-2 px-4.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 text-slate-700 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider border border-cyan-500/20 shadow-sm animate-pulse-slow">
                <span>{personal.tagline}</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
              <span className="block text-slate-800 dark:text-slate-200">Hi, I'm</span>
              <span className="block mt-2 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent pb-2">
                {personal.name}
              </span>
            </h1>

            {/* Scrolling Subtitles */}
            <div className="h-8">
              <p className="text-lg sm:text-xl font-medium text-indigo-600 dark:text-indigo-300">
                {subTitle}
                <span className="inline-block w-1.5 h-5 ml-1.5 bg-cyan-400 animate-pulse"></span>
              </p>
            </div>

            <p className="max-w-2xl mx-auto lg:mx-0 text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              A passionate <span className="font-semibold text-slate-800 dark:text-slate-200">B.Tech student majoring in Artificial Intelligence & Machine Learning (CSM)</span>. Deeply committed to exploring computer vision algorithms, convolutional networks, and crafting high-performance, pixel-perfect user experiences.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="flex items-center space-x-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 text-white font-bold shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer"
              >
                <span>Explore Projects</span>
                <ChevronRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-2xl bg-white/80 hover:bg-slate-100/90 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white font-bold border border-slate-200/40 dark:border-slate-700/40 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Coordinates */}
            <div className="flex justify-center lg:justify-start items-center gap-4 pt-4">
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white hover:bg-slate-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/30 dark:border-slate-700/20 text-slate-500 dark:text-slate-300 hover:text-purple-500 hover:scale-115 shadow-sm transition-all duration-300"
                  title="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white hover:bg-slate-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/30 dark:border-slate-700/20 text-slate-500 dark:text-slate-300 hover:text-indigo-500 hover:scale-115 shadow-sm transition-all duration-300"
                  title="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="p-3.5 rounded-2xl bg-white hover:bg-slate-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/30 dark:border-slate-700/20 text-slate-500 dark:text-slate-300 hover:text-pink-500 hover:scale-115 shadow-sm transition-all duration-300"
                  title="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Image / Tech Illustration Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative group w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              
              {/* Outer Glowing Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-500 animate-pulse-slow"></div>
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-indigo-500/40 animate-spin-slow pointer-events-none"></div>
              <div className="absolute inset-5 rounded-full border border-pink-500/20 animate-pulse-slow pointer-events-none"></div>

              {/* Graphic Profile Frame */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-800 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 flex items-center justify-center shadow-2xl relative">
                
                {personal.profileImage ? (
                  /* Custom Profile Photo */
                  <img 
                    src={personal.profileImage} 
                    alt={personal.name} 
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  /* Cyber Brain Illustration Fallback */
                  <svg viewBox="0 0 100 100" className="w-full h-full p-8 opacity-75 group-hover:scale-105 transition-transform duration-500">
                    <defs>
                      <linearGradient id="cyberGradHome" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#c084fc" />
                        <stop offset="50%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#22d3ee" />
                      </linearGradient>
                    </defs>
                    
                    <circle cx="50" cy="40" r="12" fill="none" stroke="url(#cyberGradHome)" strokeWidth="1.5" strokeDasharray="3 2" />
                    <circle cx="50" cy="40" r="6" fill="url(#cyberGradHome)" className="animate-pulse" />
                    
                    <line x1="50" y1="52" x2="50" y2="75" stroke="#4f46e5" strokeWidth="1" />
                    <line x1="50" y1="40" x2="25" y2="30" stroke="#a855f7" strokeWidth="0.8" />
                    <line x1="50" y1="40" x2="75" y2="30" stroke="#06b6d4" strokeWidth="0.8" />
                    <line x1="50" y1="40" x2="30" y2="55" stroke="#ec4899" strokeWidth="0.8" />
                    <line x1="50" y1="40" x2="70" y2="55" stroke="#3b82f6" strokeWidth="0.8" />

                    <circle cx="25" cy="30" r="3" fill="#a855f7" />
                    <circle cx="75" cy="30" r="3" fill="#06b6d4" />
                    <circle cx="30" cy="55" r="3" fill="#ec4899" />
                    <circle cx="70" cy="55" r="3" fill="#3b82f6" />
                    
                    <circle cx="50" cy="75" r="2.5" fill="#22c55e" />
                    <path d="M 40,70 L 60,70" stroke="#475569" strokeWidth="1" />
                    <circle cx="50" cy="40" r="24" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                  </svg>
                )}

                {/* Cyber HUD Banner */}
                {personal.hudText && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-slate-950/70 border border-cyan-500/30 text-[9px] font-mono text-cyan-400 tracking-widest uppercase">
                    {personal.hudText}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Down arrow scroll helper */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="p-2 text-slate-400 hover:text-cyan-400 transition-colors" aria-label="Scroll down">
          <ArrowDown className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
