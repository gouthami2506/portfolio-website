import React, { useState, useEffect } from 'react';
import { Award, Calendar, ShieldCheck, ExternalLink } from 'lucide-react';
import { getCertificates } from '../utils/storage';

export default function Certifications() {
  const [certificates, setCertificates] = useState([]);

  const loadCertificates = () => {
    setCertificates(getCertificates());
  };

  useEffect(() => {
    loadCertificates();
    window.addEventListener('certificates_updated', loadCertificates);
    return () => window.removeEventListener('certificates_updated', loadCertificates);
  }, []);

  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-900/40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Licenses & <span className="text-purple-500">Certifications</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Verified credentials completed in neural network architectures, regression, classification, and statistical computing.
          </p>
        </div>

        {/* Grid list */}
        {certificates.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-darkCard border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 dark:text-slate-400">No certificates uploaded yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="group relative flex flex-col rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 overflow-hidden shadow-sm hover:shadow-xl hover:border-cyan-500/20 dark:hover:border-cyan-400/25 transition-all duration-300 card-hover"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200/25 dark:border-slate-850/15">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full bg-gradient-to-tr from-slate-50 to-purple-900/10 dark:from-slate-800 dark:to-purple-950/20 text-purple-500/30 dark:text-purple-400/20">
                      <Award className="h-14 w-14 animate-pulse-slow" />
                    </div>
                  )}
                  {/* Verified ribbon */}
                  <div className="absolute top-4 right-4 inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500 text-white shadow-sm border border-emerald-400/20">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Verified</span>
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-2 leading-snug group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {cert.name}
                  </h3>

                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4 mt-auto">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>Issued {cert.issueDate}</span>
                  </div>

                  {cert.credentialId && (
                    <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mb-5 leading-normal bg-slate-50 dark:bg-slate-800/40 p-2 rounded-xl border border-slate-200/25">
                      <span className="font-semibold text-slate-500">ID:</span> {cert.credentialId}
                    </div>
                  )}

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-2xl bg-slate-50 hover:bg-indigo-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/30 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-all duration-300 w-full hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
