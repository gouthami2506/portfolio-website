import React, { useState, useEffect } from 'react';
import { Code, Brain, Globe, Database, Sparkles } from 'lucide-react';
import { getSkills } from '../utils/storage';

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [animated, setAnimated] = useState(false);

  const loadSkills = () => {
    setSkills(getSkills());
  };

  useEffect(() => {
    loadSkills();
    window.addEventListener('skills_updated', loadSkills);
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => {
      window.removeEventListener('skills_updated', loadSkills);
      clearTimeout(timer);
    };
  }, []);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'AI & Machine Learning':
        return <Brain className="h-6 w-6 text-purple-500" />;
      case 'Core Programming':
        return <Code className="h-6 w-6 text-indigo-500" />;
      case 'Web Engineering':
        return <Globe className="h-6 w-6 text-cyan-500" />;
      default:
        return <Database className="h-6 w-6 text-pink-500" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Technical <span className="text-cyan-500">Skills</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of programming languages, machine learning architectures, web technologies, and database ecosystems in my current arsenal.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 hover:border-cyan-500/30 dark:hover:border-cyan-400/30 shadow-md shadow-slate-100/40 dark:shadow-none hover:shadow-lg transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3.5 mb-8">
                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  {getCategoryIcon(category.category)}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  {category.category}
                </h3>
              </div>

              {/* Skills Progress Bars */}
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center space-x-1">
                        <Sparkles className="h-3 w-3 text-cyan-400" />
                        <span>{skill.name}</span>
                      </span>
                      <span className="font-mono text-cyan-500">{skill.percentage}%</span>
                    </div>
                    
                    {/* Progress track */}
                    <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/20">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: animated ? `${skill.percentage}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
