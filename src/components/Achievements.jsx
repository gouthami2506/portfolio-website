import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, Award, Code, Sparkles } from 'lucide-react';
import { getAchievements } from '../utils/storage';

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);

  const loadAchievements = () => {
    setAchievements(getAchievements());
  };

  useEffect(() => {
    loadAchievements();
    window.addEventListener('achievements_updated', loadAchievements);
    return () => window.removeEventListener('achievements_updated', loadAchievements);
  }, []);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Hackathon':
        return <Trophy className="h-6 w-6 text-amber-500" />;
      case 'Coding Contest':
        return <Code className="h-6 w-6 text-cyan-500" />;
      default:
        return <Award className="h-6 w-6 text-indigo-500" />;
    }
  };

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-darkBg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Key <span className="text-purple-500">Achievements</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Hackathon standings, coding honors, technical paper presentations, and research achievements.
          </p>
        </div>

        {/* Grid list */}
        {achievements.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-850/15 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 dark:text-slate-400">No achievements recorded yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col sm:flex-row gap-6 p-6 rounded-3xl bg-slate-50 dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 hover:border-cyan-500/20 dark:hover:border-cyan-400/20 shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
              >
                {/* Visual Image cover */}
                <div className="flex-shrink-0">
                  {item.imageUrl ? (
                    <div className="relative h-28 w-28 rounded-2xl overflow-hidden bg-slate-100 mx-auto border border-slate-200/20">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-28 w-28 rounded-2xl bg-purple-500/10 text-purple-500 dark:bg-slate-800 dark:text-purple-400 mx-auto">
                      {getCategoryIcon(item.category)}
                    </div>
                  )}
                </div>

                {/* Info Column */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200/10">
                        <Sparkles className="h-3 w-3 mr-0.5" />
                        {item.category}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-3">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </div>

                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
