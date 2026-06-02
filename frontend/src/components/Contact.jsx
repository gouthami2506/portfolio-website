import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addMessage, getContactInfo } from '../utils/storage';

export default function Contact() {
  const [contact, setContact] = useState({
    email: "gouthami.macharla@gmail.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, Telangana, India",
    linkedin: "",
    github: ""
  });

  const loadData = () => {
    setContact(getContactInfo());
  };

  useEffect(() => {
    loadData();
    window.addEventListener('contact_info_updated', loadData);
    return () => window.removeEventListener('contact_info_updated', loadData);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' }); // success / error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const triggerConfetti = () => {
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#a855f7', '#ec4899', '#06b6d4']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#a855f7', '#ec4899', '#06b6d4']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', text: 'Please fill out all required fields.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', text: '' });

    // Mock network latency for sleek micro UX
    setTimeout(() => {
      try {
        // Save to LocalStorage Message Queue
        addMessage(formData);
        
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been received and saved locally in localStorage. It can be viewed instantly in the Admin Panel Inbox!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        triggerConfetti();
      } catch (err) {
        console.error(err);
        setStatus({
          type: 'error',
          text: 'Local storage writing failure.',
        });
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-darkBg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Get In <span className="text-purple-500">Touch</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Have a project idea, feedback on my neural networks research, or looking to collaborate? Drop me a message below!
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                Contact Information
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Feel free to reach out via email, phone, or stop by Narsimha Reddy Engineering College. I'm always open to discussing new machine learning benchmarks, open-source projects, and research opportunities.
              </p>

              <div className="space-y-6 pt-4">
                {contact.email && (
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl text-purple-500 border border-slate-200/25 dark:border-slate-800/40 shadow-sm">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email Me</h4>
                      <a href={`mailto:${contact.email}`} className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-purple-500 transition-colors">
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {contact.phone && (
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl text-indigo-500 border border-slate-200/25 dark:border-slate-800/40 shadow-sm">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Call Me</h4>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {contact.phone}
                      </span>
                    </div>
                  </div>
                )}

                {contact.location && (
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl text-cyan-500 border border-slate-200/25 dark:border-slate-800/40 shadow-sm">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Location</h4>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {contact.location}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {contact.linkedin && (
              <div className="pt-8 border-t border-slate-200/40 dark:border-slate-800/30 mt-8">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-cyan-500 inline-flex items-center space-x-1.5 hover:underline cursor-pointer group"
                >
                  <span>View LinkedIn Profile</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            )}
          </div>

          {/* Right panel: Glass Form card */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 shadow-md">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              Send a Message
            </h3>

            {status.text && (
              <div 
                className={`mb-6 p-4 rounded-2xl border flex items-start space-x-3 text-sm animate-in fade-in slide-in-from-top-2 duration-300 ${
                  status.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200/20'
                    : 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200/20'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5 text-emerald-500" />
                ) : (
                  <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5 text-rose-500" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/65 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/65 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/65 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200"
                  placeholder="What is this regarding?"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/65 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200 resize-none"
                  placeholder="Tell me about your project or queries..."
                  required
                ></textarea>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 disabled:bg-slate-400 text-white font-bold shadow-lg shadow-indigo-600/15 transition-all duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span>Saving Inquiries...</span>
                ) : (
                  <>
                    <Send className="h-4.5 w-4.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
