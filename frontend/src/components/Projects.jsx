import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, Code2, Sparkles } from 'lucide-react';
import { getProjects } from '../utils/storage';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  const loadProjects = () => {
    setProjects(getProjects());
  };

  useEffect(() => {
    loadProjects();
    window.addEventListener('projects_updated', loadProjects);
    return () => window.removeEventListener('projects_updated', loadProjects);
  }, []);

  const filterCategories = ['All', 'AI/ML', 'React.js', 'Python', 'Node.js'];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'AI/ML') {
      return project.technologies.some(tech => 
        /tensorflow|pytorch|keras|yolo|opencv|deep learning|ml|ai/i.test(tech)
      );
    }
    return project.technologies.some(tech => 
      tech.toLowerCase().includes(filter.toLowerCase())
    );
  });

  return (
    <section id="projects" className="py-20 bg-white dark:bg-darkBg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            My <span className="text-purple-500">Projects</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A showcase of developmental research, intelligence systems, and full-stack solutions built during my academic journey.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-semibold border transition-all duration-300 hover:scale-105 cursor-pointer ${
                filter === cat
                  ? 'bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 text-white border-transparent shadow-md'
                  : 'bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 border-slate-200/50 dark:border-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid list */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-850/15 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 dark:text-slate-400">No projects found matching the filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative flex flex-col rounded-3xl bg-slate-50 dark:bg-darkCard border border-slate-200/40 dark:border-slate-800/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
              >
                {/* Image Cover */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-200/30 border-b border-slate-200/20 dark:border-slate-800/20">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full bg-gradient-to-tr from-slate-100 to-purple-900/10 dark:from-slate-800 dark:to-purple-950/20 text-slate-400 dark:text-slate-600">
                      <Code2 className="h-12 w-12 opacity-40 animate-pulse-slow" />
                    </div>
                  )}
                  {/* Decorative mesh */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto mb-5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-100/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/30">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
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
