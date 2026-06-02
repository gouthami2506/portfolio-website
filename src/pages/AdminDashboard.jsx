import React, { useState, useEffect } from 'react';
import { 
  Trophy, Award, Code, Mail, FileText, Upload, Plus, Edit, Trash2, Check, X, 
  Loader2, LogOut, LayoutDashboard, CheckSquare, RefreshCw, Eye, Sparkles, User, MapPin,
  GraduationCap
} from 'lucide-react';
import {
  getProjects, addProject, updateProject, deleteProject,
  getCertificates, addCertificate, updateCertificate, deleteCertificate,
  getAchievements, addAchievement, updateAchievement, deleteAchievement,
  getMessages, deleteMessage, markMessageRead,
  getResume, saveResume,
  getPersonalInfo, savePersonalInfo,
  getAboutInfo, saveAboutInfo,
  getEducationList, addEducation, updateEducation, deleteEducation,
  getContactInfo, saveContactInfo,
  getSkills, saveSkills
} from '../utils/storage';

export default function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('projects');
  
  // Data lists
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [messages, setMessages] = useState([]);
  const [education, setEducation] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resume, setResume] = useState(null);

  // Key-value settings states
  const [personal, setPersonal] = useState({ name: '', titles: [], tagline: '', hudText: '', profileImage: '' });
  const [about, setAbout] = useState({ title: '', desc1: '', desc2: '', highlights: [] });
  const [contact, setContact] = useState({ email: '', phone: '', linkedin: '', github: '', location: '' });

  // Loading/feedback states
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' }); // success / error

  // Modals state
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null); // null means adding new

  // Forms state
  const [projectForm, setProjectForm] = useState({ title: '', description: '', technologies: '', githubLink: '', liveLink: '', order: '0' });
  const [certForm, setCertForm] = useState({ name: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '' });
  const [achieveForm, setAchieveForm] = useState({ title: '', description: '', date: '', category: 'Hackathon' });
  const [eduForm, setEduForm] = useState({ degree: '', institution: '', period: '', details: '' });

  const [uploadedBase64, setUploadedBase64] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = () => {
    setLoading(true);
    setTimeout(() => {
      setProjects(getProjects());
      setCertificates(getCertificates());
      setAchievements(getAchievements());
      setMessages(getMessages());
      setResume(getResume());
      setEducation(getEducationList());
      setSkills(getSkills());
      setPersonal(getPersonalInfo());
      setAbout(getAboutInfo());
      setContact(getContactInfo());
      setLoading(false);
    }, 400);
  };

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: '', text: '' }), 4000);
  };

  // ----------------- Base64 Uploader -----------------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ----------------- Save Key-Value Sections -----------------
  const handleSavePersonal = (e) => {
    e.preventDefault();
    setActionLoading(true);
    setTimeout(() => {
      const titlesArray = typeof personal.titles === 'string'
        ? personal.titles.split(',').map(t => t.trim())
        : personal.titles;

      const payload = {
        ...personal,
        titles: titlesArray,
        profileImage: uploadedBase64 || personal.profileImage
      };
      
      savePersonalInfo(payload);
      setPersonal(payload);
      setUploadedBase64('');
      setUploadedFileName('');
      window.dispatchEvent(new Event('personal_info_updated'));
      showToast('success', 'Personal details and profile photo updated successfully!');
      setActionLoading(false);
    }, 450);
  };

  const handleSaveAbout = (e) => {
    e.preventDefault();
    setActionLoading(true);
    setTimeout(() => {
      saveAboutInfo(about);
      window.dispatchEvent(new Event('about_info_updated'));
      showToast('success', 'About Me biography and highlights updated successfully!');
      setActionLoading(false);
    }, 450);
  };

  const handleSaveContact = (e) => {
    e.preventDefault();
    setActionLoading(true);
    setTimeout(() => {
      saveContactInfo(contact);
      window.dispatchEvent(new Event('contact_info_updated'));
      showToast('success', 'Contact coordinates updated successfully!');
      setActionLoading(false);
    }, 450);
  };

  // ----------------- CRUD Handlers (Projects, Certs, Achievements, Education) -----------------
  const openAddModal = () => {
    setEditingItem(null);
    setUploadedBase64('');
    setUploadedFileName('');
    setProjectForm({ title: '', description: '', technologies: '', githubLink: '', liveLink: '', order: '0' });
    setCertForm({ name: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '' });
    setAchieveForm({ title: '', description: '', date: '', category: 'Hackathon' });
    setEduForm({ degree: '', institution: '', period: '', details: '' });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setUploadedBase64(item.imageUrl || '');
    setUploadedFileName('');

    if (activeTab === 'projects') {
      setProjectForm({
        title: item.title,
        description: item.description,
        technologies: item.technologies.join(', '),
        githubLink: item.githubLink,
        liveLink: item.liveLink,
        order: String(item.order || 0)
      });
    } else if (activeTab === 'certificates') {
      setCertForm({
        name: item.name,
        issuer: item.issuer,
        issueDate: item.issueDate,
        credentialId: item.credentialId,
        credentialUrl: item.credentialUrl
      });
    } else if (activeTab === 'achievements') {
      setAchieveForm({
        title: item.title,
        description: item.description,
        date: item.date,
        category: item.category
      });
    } else if (activeTab === 'education') {
      setEduForm({
        degree: item.degree,
        institution: item.institution,
        period: item.period,
        details: item.details
      });
    }
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm(`Are you sure you want to delete this ${activeTab.slice(0,-1)}?`)) return;

    setActionLoading(true);
    setTimeout(() => {
      if (activeTab === 'projects') {
        deleteProject(id);
        window.dispatchEvent(new Event('projects_updated'));
      }
      if (activeTab === 'certificates') {
        deleteCertificate(id);
        window.dispatchEvent(new Event('certificates_updated'));
      }
      if (activeTab === 'achievements') {
        deleteAchievement(id);
        window.dispatchEvent(new Event('achievements_updated'));
      }
      if (activeTab === 'education') {
        deleteEducation(id);
        window.dispatchEvent(new Event('education_info_updated'));
      }

      showToast('success', `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)} deleted successfully!`);
      fetchDashboardData();
      setActionLoading(false);
    }, 400);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setActionLoading(true);

    setTimeout(() => {
      if (activeTab === 'projects') {
        const payload = { ...projectForm, imageUrl: uploadedBase64, order: Number(projectForm.order) };
        if (editingItem) {
          updateProject({ ...payload, id: editingItem.id });
        } else {
          addProject(payload);
        }
        window.dispatchEvent(new Event('projects_updated'));
      } else if (activeTab === 'certificates') {
        const payload = { ...certForm, imageUrl: uploadedBase64 };
        if (editingItem) {
          updateCertificate({ ...payload, id: editingItem.id });
        } else {
          addCertificate(payload);
        }
        window.dispatchEvent(new Event('certificates_updated'));
      } else if (activeTab === 'achievements') {
        const payload = { ...achieveForm, imageUrl: uploadedBase64 };
        if (editingItem) {
          updateAchievement({ ...payload, id: editingItem.id });
        } else {
          addAchievement(payload);
        }
        window.dispatchEvent(new Event('achievements_updated'));
      } else if (activeTab === 'education') {
        if (editingItem) {
          updateEducation({ ...eduForm, id: editingItem.id });
        } else {
          addEducation(eduForm);
        }
        window.dispatchEvent(new Event('education_info_updated'));
      }

      showToast('success', `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)} saved successfully!`);
      setShowModal(false);
      fetchDashboardData();
      setActionLoading(false);
    }, 450);
  };

  // ----------------- Skills Category Management -----------------
  const handleSkillPercentChange = (catIdx, skillIdx, val) => {
    const updated = [...skills];
    updated[catIdx].skills[skillIdx].percentage = Number(val);
    setSkills(updated);
  };

  const handleSkillNameChange = (catIdx, skillIdx, val) => {
    const updated = [...skills];
    updated[catIdx].skills[skillIdx].name = val;
    setSkills(updated);
  };

  const handleSaveSkills = (e) => {
    e.preventDefault();
    setActionLoading(true);
    setTimeout(() => {
      saveSkills(skills);
      window.dispatchEvent(new Event('skills_updated'));
      showToast('success', 'Skills matrix updated successfully!');
      setActionLoading(false);
    }, 450);
  };

  // ----------------- Messages Handlers -----------------
  const handleMarkAsRead = (id) => {
    markMessageRead(id);
    showToast('success', 'Message marked as read.');
    fetchDashboardData();
  };

  const handleDeleteMessage = (id) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    deleteMessage(id);
    showToast('success', 'Inquiry deleted successfully.');
    fetchDashboardData();
  };

  // ----------------- Resume Upload -----------------
  const handleResumeUpload = (e) => {
    e.preventDefault();
    if (!uploadedBase64) {
      showToast('error', 'Please select a PDF file first.');
      return;
    }

    setActionLoading(true);
    setTimeout(() => {
      const updatedResume = saveResume(uploadedFileName, uploadedBase64);
      setResume(updatedResume);
      setUploadedBase64('');
      setUploadedFileName('');
      window.dispatchEvent(new Event('resume_updated'));
      showToast('success', 'CV PDF uploaded successfully!');
      setActionLoading(false);
    }, 500);
  };

  const unreadMessagesCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-slate-200/50 dark:border-slate-800/40">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight flex items-center space-x-2">
              <LayoutDashboard className="h-7 w-7 text-purple-500 animate-pulse-slow" />
              <span>Dynamic Admin Panel</span>
            </h1>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Logged in as <span className="font-semibold text-purple-600 dark:text-purple-400">{localStorage.getItem('adminSessionEmail')}</span>
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={fetchDashboardData}
              className="p-2.5 rounded-xl text-slate-500 hover:text-cyan-500 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/40 shadow-sm transition-transform active:rotate-180 duration-500 cursor-pointer"
              title="Refresh Collections"
            >
              <RefreshCw className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={onLogout}
              className="flex items-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-600/10 hover:scale-105 active:scale-95 transition-all text-xs font-semibold cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Global Toast */}
        {toast.text && (
          <div 
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl border flex items-center space-x-2 text-sm shadow-xl animate-in slide-in-from-bottom-5 duration-300 ${
              toast.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200/30'
                : 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200/30'
            }`}
          >
            {toast.type === 'success' ? <Check className="h-4.5 w-4.5" /> : <X className="h-4.5 w-4.5" />}
            <span className="font-semibold">{toast.text}</span>
          </div>
        )}

        {/* Tab Selection */}
        <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 gap-1.5 mb-8">
          {[
            { id: 'projects', label: 'Projects', icon: <Code className="h-4 w-4" /> },
            { id: 'certificates', label: 'Certificates', icon: <Award className="h-4 w-4" /> },
            { id: 'achievements', label: 'Achievements', icon: <Trophy className="h-4 w-4" /> },
            { id: 'personal', label: 'Personal Info', icon: <User className="h-4 w-4" /> },
            { id: 'about', label: 'About Me', icon: <Sparkles className="h-4 w-4" /> },
            { id: 'education', label: 'Education', icon: <GraduationCap className="h-4 w-4" /> },
            { id: 'skills', label: 'Skills', icon: <Sparkles className="h-4 w-4" /> },
            { id: 'contact', label: 'Contact Info', icon: <MapPin className="h-4 w-4" /> },
            { id: 'resume', label: 'Resume', icon: <FileText className="h-4 w-4" /> },
            { id: 'messages', label: `Messages (${messages.length})`, icon: <Mail className="h-4 w-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setUploadedBase64(''); setUploadedFileName(''); }}
              className={`flex items-center space-x-1.5 px-4 py-2.5 border-b-2 font-bold text-xs transition-colors tracking-wide uppercase cursor-pointer ${
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-500'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Main Tab Wrapper */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 rounded-3xl">
            <Loader2 className="h-10 w-10 text-purple-500 animate-spin mb-4" />
            <p className="text-slate-500 dark:text-slate-400 text-sm">Synchronizing localStorage models...</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/50 dark:border-slate-800/30 shadow-sm p-6 sm:p-8">
            
            {/* PROJECTS, CERTS, ACHIEVEMENTS, EDUCATION LIST LISTINGS */}
            {(activeTab === 'projects' || activeTab === 'certificates' || activeTab === 'achievements' || activeTab === 'education') && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 capitalize">
                    Manage {activeTab}
                  </h3>
                  <button
                    onClick={openAddModal}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-xs shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
                  >
                    <Plus className="h-4.5 w-4.5" />
                    <span>Add {activeTab.slice(0, -1)}</span>
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200/40 dark:border-slate-800/30">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/30 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200/45 dark:border-slate-800/30">
                        <th className="px-6 py-4">Title / Name / Degree</th>
                        <th className="px-6 py-4">Context / School</th>
                        <th className="px-6 py-4">Image Cover</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-xs">
                      {activeTab === 'projects' && projects.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">{item.title}</td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{item.technologies.slice(0, 3).join(', ')}</td>
                          <td className="px-6 py-4 text-emerald-500 font-semibold">{item.imageUrl ? 'Thumb Loaded' : 'No Cover'}</td>
                          <td className="px-6 py-4 flex items-center justify-center space-x-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/20 rounded-xl cursor-pointer"><Edit className="h-4 w-4" /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                          </td>
                        </tr>
                      ))}
                      {activeTab === 'certificates' && certificates.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">{item.name}</td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{item.issuer}</td>
                          <td className="px-6 py-4 text-emerald-500 font-semibold">{item.imageUrl ? 'Thumb Loaded' : 'No Image'}</td>
                          <td className="px-6 py-4 flex items-center justify-center space-x-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/20 rounded-xl cursor-pointer"><Edit className="h-4 w-4" /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                          </td>
                        </tr>
                      ))}
                      {activeTab === 'achievements' && achievements.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">{item.title}</td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{item.category}</td>
                          <td className="px-6 py-4 text-emerald-500 font-semibold">{item.imageUrl ? 'Thumb Loaded' : 'No Image'}</td>
                          <td className="px-6 py-4 flex items-center justify-center space-x-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/20 rounded-xl cursor-pointer"><Edit className="h-4 w-4" /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                          </td>
                        </tr>
                      ))}
                      {activeTab === 'education' && education.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">{item.degree}</td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{item.institution}</td>
                          <td className="px-6 py-4 text-slate-400">{item.period}</td>
                          <td className="px-6 py-4 flex items-center justify-center space-x-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/20 rounded-xl cursor-pointer"><Edit className="h-4 w-4" /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {(activeTab === 'projects' ? projects.length : activeTab === 'certificates' ? certificates.length : activeTab === 'achievements' ? achievements.length : education.length) === 0 && (
                    <div className="text-center py-10 text-slate-400">
                      No records exist inside this database collection.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: Personal Details */}
            {activeTab === 'personal' && (
              <form onSubmit={handleSavePersonal} className="max-w-xl mx-auto space-y-5">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Personal Information</h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Full Name</label>
                  <input
                    type="text"
                    value={personal.name}
                    onChange={(e) => setPersonal({ ...personal, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Scrolling Subtitles (comma separated)</label>
                  <input
                    type="text"
                    value={Array.isArray(personal.titles) ? personal.titles.join(', ') : personal.titles}
                    onChange={(e) => setPersonal({ ...personal, titles: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Intro Tagline</label>
                  <input
                    type="text"
                    value={personal.tagline}
                    onChange={(e) => setPersonal({ ...personal, tagline: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Cyber HUD tag</label>
                  <input
                    type="text"
                    value={personal.hudText}
                    onChange={(e) => setPersonal({ ...personal, hudText: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Upload Profile Picture (PNG/JPG)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full text-xs text-slate-500 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 cursor-pointer"
                  />
                </div>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/10 cursor-pointer hover:scale-102 transition-transform"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  <span>Save Personal Info</span>
                </button>
              </form>
            )}

            {/* TAB: About Me */}
            {activeTab === 'about' && (
              <form onSubmit={handleSaveAbout} className="max-w-xl mx-auto space-y-5">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">About Me Biography</h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Section Subtitle</label>
                  <input
                    type="text"
                    value={about.title}
                    onChange={(e) => setAbout({ ...about, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Bio Paragraph 1</label>
                  <textarea
                    rows="3"
                    value={about.desc1}
                    onChange={(e) => setAbout({ ...about, desc1: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 resize-none"
                    required
                  ></textarea>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Bio Paragraph 2</label>
                  <textarea
                    rows="3"
                    value={about.desc2}
                    onChange={(e) => setAbout({ ...about, desc2: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 resize-none"
                  ></textarea>
                </div>

                {/* highlights details */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wider">Highlight Badges</h4>
                  {about.highlights && about.highlights.map((hl, idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-4 p-3.5 rounded-xl border border-slate-200/35 bg-slate-50/50 dark:bg-slate-900/30">
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Badge {idx+1} Title</label>
                        <input
                          type="text"
                          value={hl.title}
                          onChange={(e) => {
                            const updated = [...about.highlights];
                            updated[idx].title = e.target.value;
                            setAbout({ ...about, highlights: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-darkCard border border-slate-200/20 text-xs text-slate-800 dark:text-slate-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Badge {idx+1} Desc</label>
                        <input
                          type="text"
                          value={hl.desc}
                          onChange={(e) => {
                            const updated = [...about.highlights];
                            updated[idx].desc = e.target.value;
                            setAbout({ ...about, highlights: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-darkCard border border-slate-200/20 text-xs text-slate-800 dark:text-slate-100"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/10 cursor-pointer hover:scale-102 transition-transform"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  <span>Save About Bio</span>
                </button>
              </form>
            )}

            {/* TAB: Skills percentages management */}
            {activeTab === 'skills' && (
              <form onSubmit={handleSaveSkills} className="space-y-8 max-w-4xl mx-auto">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200/35">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Skills Percentages matrix</h3>
                    <p className="text-[10px] text-slate-400">Control individual technology progress bar parameters.</p>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="flex items-center space-x-1.5 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md cursor-pointer hover:scale-102 transition-transform"
                  >
                    {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    <span>Save Skills matrix</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {skills.map((cat, catIdx) => (
                    <div key={catIdx} className="p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/35 space-y-4">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center space-x-1">
                        <Sparkles className="h-4 w-4 text-purple-400" />
                        <span>{cat.category}</span>
                      </h4>

                      <div className="space-y-4 pt-2">
                        {cat.skills.map((skill, skillIdx) => (
                          <div key={skillIdx} className="grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-8">
                              <input
                                type="text"
                                value={skill.name}
                                onChange={(e) => handleSkillNameChange(catIdx, skillIdx, e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-darkCard border border-slate-200/20 text-xs font-semibold text-slate-700 dark:text-slate-300"
                              />
                            </div>
                            <div className="col-span-4 flex items-center space-x-2">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={skill.percentage}
                                onChange={(e) => handleSkillPercentChange(catIdx, skillIdx, e.target.value)}
                                className="w-16 px-2 py-2 rounded-lg bg-white dark:bg-darkCard border border-slate-200/20 text-xs font-mono font-bold text-center text-cyan-500"
                              />
                              <span className="text-xs font-mono font-bold text-slate-400">%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </form>
            )}

            {/* TAB: Contact Info */}
            {activeTab === 'contact' && (
              <form onSubmit={handleSaveContact} className="max-w-xl mx-auto space-y-5">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Contact Coordinates & Anchors</h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Email Address</label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Phone Number</label>
                  <input
                    type="text"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Physical Location</label>
                  <input
                    type="text"
                    value={contact.location}
                    onChange={(e) => setContact({ ...contact, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">GitHub URL</label>
                  <input
                    type="url"
                    value={contact.github}
                    onChange={(e) => setContact({ ...contact, github: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">LinkedIn URL</label>
                  <input
                    type="url"
                    value={contact.linkedin}
                    onChange={(e) => setContact({ ...contact, linkedin: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/10 cursor-pointer hover:scale-102 transition-transform"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  <span>Save Coordinates</span>
                </button>
              </form>
            )}

            {/* TAB: Resume PDF Upload */}
            {activeTab === 'resume' && (
              <div className="max-w-xl mx-auto py-4">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
                  Update Portfolio Resume Document
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  Upload a fresh PDF copy of your resume. This action will deactivate previous CV references, linking the newly uploaded PDF file as a Base64 string statically for readers!
                </p>

                {resume && (
                  <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-200/20 mb-8 flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wide text-[10px]">Active CV</h4>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 font-mono">{resume.fileName}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Uploaded: {new Date(resume.uploadedAt).toLocaleDateString()}</p>
                    </div>
                    <a
                      href={resume.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 p-2.5 rounded-xl bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 border border-indigo-200/20 shadow-sm"
                      title="Preview Resume"
                    >
                      <Eye className="h-4 w-4" />
                    </a>
                  </div>
                )}

                <form onSubmit={handleResumeUpload} className="space-y-6 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/30 bg-slate-50/50 dark:bg-slate-900/35">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Select CV File (PDF Format Only)
                    </label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="w-full text-xs text-slate-500 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30 p-4 rounded-2xl bg-white dark:bg-darkCard cursor-pointer"
                      required
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-md cursor-pointer hover:scale-102 transition-transform"
                  >
                    <Upload className="h-4 w-4" />
                    <span>{actionLoading ? 'Uploading Base64 PDF...' : 'Upload & Set Active CV'}</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB: Message Inbox Logs */}
            {activeTab === 'messages' && (
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-6">
                  Contact Form Inquiries Inbox
                </h3>

                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-6 rounded-3xl border transition-all duration-300 ${
                        msg.isRead
                          ? 'bg-slate-50/30 dark:bg-slate-900/10 border-slate-200/40 dark:border-slate-800/20'
                          : 'bg-purple-500/[0.03] dark:bg-purple-500/[0.02] border-purple-500/15 dark:border-purple-400/15 shadow-sm'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                            {msg.name}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono ml-2">
                            ({msg.email})
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2.5">
                          <span className="text-[10px] text-slate-400">
                            {new Date(msg.createdAt).toLocaleString()}
                          </span>
                          
                          {!msg.isRead && (
                            <button
                              onClick={() => handleMarkAsRead(msg.id)}
                              className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                              title="Mark as Read"
                            >
                              <CheckSquare className="h-3 w-3" />
                              <span>Mark Read</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"
                            title="Delete inquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                        Subject: <span className="font-medium text-slate-600 dark:text-slate-400">{msg.subject}</span>
                      </h4>

                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-white/40 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200/15">
                        {msg.message}
                      </p>
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <div className="text-center py-10 text-slate-400">
                      No user inquiries received yet.
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

      </div>

      {/* OVERLAY MODAL FORM (Projects, Certs, Achievements, Education CRUDs) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white dark:bg-darkCard rounded-3xl border border-slate-200/50 dark:border-slate-800/30 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/30">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 capitalize">
                {editingItem ? 'Edit' : 'Add New'} {activeTab.slice(0, -1)}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="flex-grow overflow-y-auto p-6 space-y-5">
              
              {/* PROJECTS form fields */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="Crop Disease Detector"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Description *</label>
                    <textarea
                      required
                      rows="4"
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 resize-none"
                      placeholder="Deep neural network mapping crop disease classifies..."
                    ></textarea>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Technologies (comma separated) *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.technologies}
                      onChange={(e) => setProjectForm({...projectForm, technologies: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="React.js, TensorFlow, PyTorch"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Github link</label>
                      <input
                        type="url"
                        value={projectForm.githubLink}
                        onChange={(e) => setProjectForm({...projectForm, githubLink: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                        placeholder="https://github.com/..."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Live Demo link</label>
                      <input
                        type="url"
                        value={projectForm.liveLink}
                        onChange={(e) => setProjectForm({...projectForm, liveLink: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Ordering Index</label>
                    <input
                      type="number"
                      value={projectForm.order}
                      onChange={(e) => setProjectForm({...projectForm, order: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="0"
                    />
                  </div>
                </div>
              )}

              {/* CERTIFICATES form fields */}
              {activeTab === 'certificates' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Certificate Title *</label>
                    <input
                      type="text"
                      required
                      value={certForm.name}
                      onChange={(e) => setCertForm({...certForm, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="Supervised Machine Learning..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Issuing Organization *</label>
                    <input
                      type="text"
                      required
                      value={certForm.issuer}
                      onChange={(e) => setCertForm({...certForm, issuer: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="Stanford University & Coursera"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Issue Date *</label>
                    <input
                      type="text"
                      required
                      value={certForm.issueDate}
                      onChange={(e) => setCertForm({...certForm, issueDate: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="December 2025"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Credential ID</label>
                      <input
                        type="text"
                        value={certForm.credentialId}
                        onChange={(e) => setCertForm({...certForm, credentialId: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                        placeholder="COURSERA-12345"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Credential URL</label>
                      <input
                        type="url"
                        value={certForm.credentialUrl}
                        onChange={(e) => setCertForm({...certForm, credentialUrl: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                        placeholder="https://coursera.org/..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ACHIEVEMENTS form fields */}
              {activeTab === 'achievements' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Achievement Title *</label>
                    <input
                      type="text"
                      required
                      value={achieveForm.title}
                      onChange={(e) => setAchieveForm({...achieveForm, title: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="Smart India Hackathon Winner"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Description *</label>
                    <textarea
                      required
                      rows="4"
                      value={achieveForm.description}
                      onChange={(e) => setAchieveForm({...achieveForm, description: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 resize-none"
                      placeholder="Led six B.Tech students in engineering road pothole..."
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Achievement Date *</label>
                      <input
                        type="text"
                        required
                        value={achieveForm.date}
                        onChange={(e) => setAchieveForm({...achieveForm, date: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                        placeholder="October 2025"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Category *</label>
                      <select
                        value={achieveForm.category}
                        onChange={(e) => setAchieveForm({...achieveForm, category: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        <option value="Hackathon">Hackathon</option>
                        <option value="Academic">Academic</option>
                        <option value="Coding Contest">Coding Contest</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* EDUCATION form fields */}
              {activeTab === 'education' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Degree / Course *</label>
                    <input
                      type="text"
                      required
                      value={eduForm.degree}
                      onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="B.Tech in Artificial Intelligence..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Institution / School *</label>
                    <input
                      type="text"
                      required
                      value={eduForm.institution}
                      onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="Narsimha Reddy Engineering College"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Period / Duration *</label>
                    <input
                      type="text"
                      required
                      value={eduForm.period}
                      onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100"
                      placeholder="2024 - Present"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Details & Achievements *</label>
                    <textarea
                      required
                      rows="4"
                      value={eduForm.details}
                      onChange={(e) => setEduForm({ ...eduForm, details: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 outline-none text-xs text-slate-800 dark:text-slate-100 resize-none"
                      placeholder="GPA: 8.8/10. Focused on Deep learning..."
                    ></textarea>
                  </div>
                </div>
              )}

              {/* image selection attachment (only for Projects, Certs, Achievements) */}
              {(activeTab === 'projects' || activeTab === 'certificates' || activeTab === 'achievements') && (
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Attach Thumbnail Image (converts to Base64 in LocalStorage)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full text-xs text-slate-500 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 cursor-pointer"
                  />
                </div>
              )}

              {/* Action buttons */}
              <div className="flex justify-end items-center space-x-3 pt-6 border-t border-slate-200/50 dark:border-slate-800/30 mt-8">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 rounded-xl text-xs font-bold text-slate-500 bg-slate-50 dark:bg-slate-800 border border-slate-200/35 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  <span>{editingItem ? 'Save Updates' : 'Add Record'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
