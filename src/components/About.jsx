import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Award, Calendar, MapPin, Zap } from 'lucide-react';
import { getAboutInfo, getEducationList } from '../utils/storage';

export default function About() {
  const [about, setAboutInfo] = useState({
    title: "Engineering Future Intelligence",
    desc1: "",
    desc2: "",
    highlights: []
  });
  const [education, setEducationList] = useState([]);

  const loadData = () => {
    setAboutInfo(getAboutInfo());
    setEducationList(getEducationList());
  };

  useEffect(() => {
    loadData();
    window.addEventListener('about_info_updated', loadData);
    window.addEventListener('education_info_updated', loadData);
    return () => {
      window.removeEventListener('about_info_updated', loadData);
      window.removeEventListener('education_info_updated', loadData);
    };
  }, []);

  const getHighlightIcon = (idx) => {
    switch (idx) {
      case 0:
        return <GraduationCap className="h-5 w-5" />;
      case 1:
        return <Award className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-darkBg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            About <span className="text-purple-500">Me</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Discover my background, educational milestones, and academic aspirations in the field of artificial intelligence.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Intro Panel */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              {about.title}
            </h3>
            {about.desc1 && (
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.desc1}
              </p>
            )}
            {about.desc2 && (
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.desc2}
              </p>
            )}

            {/* highlights Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {about.highlights && about.highlights.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/30 text-center hover:scale-105 transition-all duration-300"
                >
                  <div className="inline-flex p-2 bg-purple-500/10 text-purple-500 dark:text-purple-400 rounded-xl mb-2">
                    {getHighlightIcon(idx)}
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Education Column */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-cyan-500" />
              <span>Education Journey</span>
            </h3>

            {education.length === 0 ? (
              <div className="text-center py-10 text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No education records added.
              </div>
            ) : (
              <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800/60 ml-2 space-y-8">
                {education.map((edu) => (
                  <div key={edu.id} className="relative group">
                    <div className="absolute -left-[31px] top-1.5 p-1 bg-white dark:bg-darkBg rounded-full border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors duration-300">
                      <Calendar className="h-3 w-3 text-indigo-500 group-hover:text-white transition-colors" />
                    </div>
                    
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/20 hover:bg-slate-100/55 dark:hover:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/20 hover:border-slate-300 dark:hover:border-slate-700/60 shadow-sm transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                          {edu.degree}
                        </h4>
                        <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-200/20 mt-1 sm:mt-0">
                          {edu.period}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{edu.institution}</span>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
