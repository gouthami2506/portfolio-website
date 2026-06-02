import React, { useState, useEffect } from 'react';
import { Download, FileText, Eye, Sparkles } from 'lucide-react';
import { getResume } from '../utils/storage';

export default function Resume() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    // Read resume details from localStorage
    setResume(getResume());
    
    // Add event listener to capture resume updates from dashboard instantly
    const handleResumeUpdate = () => {
      setResume(getResume());
    };
    window.addEventListener('resume_updated', handleResumeUpdate);
    return () => window.removeEventListener('resume_updated', handleResumeUpdate);
  }, []);

  return (
    <section id="resume" className="py-20 bg-slate-50 dark:bg-slate-900/40 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Curriculum <span className="text-purple-500">Vitae</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Review my experience, technical tools, academic roadmap, and publications. Preview online or save to your local machine.
          </p>
        </div>

        {/* Live Resume interface */}
        {resume ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Preview Box */}
            <div className="lg:col-span-8 flex flex-col rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 overflow-hidden shadow-md">
              <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800/45 border-b border-slate-200/50 dark:border-slate-800/30">
                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                  <FileText className="h-4.5 w-4.5 text-purple-500" />
                  <span className="text-xs font-bold font-mono tracking-tight line-clamp-1">{resume.fileName}</span>
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200/10">
                  <span>Interactive CV</span>
                </div>
              </div>
              
              <div className="relative flex-grow min-h-[480px] bg-slate-100 dark:bg-slate-900/60">
                <iframe
                  src={resume.filePath}
                  title="Gouthami Macharla Resume"
                  className="absolute inset-0 w-full h-full border-none"
                />
              </div>
            </div>

            {/* Right Action panel */}
            <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 shadow-md">
              <div className="space-y-6">
                <div className="p-3 bg-gradient-to-tr from-purple-500 to-cyan-500 rounded-2xl text-white shadow-md w-fit">
                  <Eye className="h-6 w-6 animate-float" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  ATS-Friendly Curriculum
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  This document highlights my technical credentials in B.Tech CSM (AIML) at Narsimha Reddy College, hackathon coordinates, TensorFlow/BERT ML project models, and Python software designs.
                </p>
                
                <div className="space-y-3 pt-2">
                  <div className="flex items-center space-x-2.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    <span>Self-updating LocalStorage PDF</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    <span>ATS compliant layouts</span>
                  </div>
                </div>
              </div>

              {/* Download anchor */}
              <a
                href={resume.filePath}
                download={resume.fileName}
                className="mt-8 flex items-center justify-center space-x-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 text-white font-bold shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-300 w-full cursor-pointer"
              >
                <Download className="h-5 w-5" />
                <span>Download PDF CV</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-darkCard rounded-3xl border border-slate-200/50 dark:border-slate-800/30">
            <p className="text-slate-500">Resume not compiled yet.</p>
          </div>
        )}

      </div>
    </section>
  );
}
