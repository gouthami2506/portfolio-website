import defaultProjects from '../data/projects.json';
import defaultCertificates from '../data/certificates.json';
import defaultAchievements from '../data/achievements.json';
import defaultSkills from '../data/skills.json';

// Initialize localStorage seed data if empty
export const initializeStorage = () => {
  if (!localStorage.getItem('portfolio_projects')) {
    localStorage.setItem('portfolio_projects', JSON.stringify(defaultProjects));
  }
  if (!localStorage.getItem('portfolio_certificates')) {
    localStorage.setItem('portfolio_certificates', JSON.stringify(defaultCertificates));
  }
  if (!localStorage.getItem('portfolio_achievements')) {
    localStorage.setItem('portfolio_achievements', JSON.stringify(defaultAchievements));
  }
  if (!localStorage.getItem('portfolio_skills')) {
    localStorage.setItem('portfolio_skills', JSON.stringify(defaultSkills));
  }
  
  // New Dynamic Configurations Seeding
  if (!localStorage.getItem('portfolio_personal')) {
    localStorage.setItem('portfolio_personal', JSON.stringify({
      name: "Gouthami Macharla",
      titles: [
        "Artificial Intelligence & Machine Learning Student",
        "Full-Stack Web Developer",
        "Algorithm & Data Science Coder",
        "SIH Hackathon Leader"
      ],
      tagline: "Available for Projects & Collaborations",
      hudText: "AIML NODE : ENG-2",
      profileImage: "" // Stored as base64 string
    }));
  }

  if (!localStorage.getItem('portfolio_about')) {
    localStorage.setItem('portfolio_about', JSON.stringify({
      title: "Engineering Future Intelligence",
      desc1: "I am Gouthami Macharla, pursuing my B.Tech degree in Computer Science and Machine Learning (CSM) at Narsimha Reddy Engineering College.",
      desc2: "I love building smart applications that combine serverless state engines with real-time deep learning models. I am deeply interested in neural network optimizations, natural language pipelines, and modern web architectures.",
      highlights: [
        { title: "AIML Major", desc: "B.Tech 2nd Year (CSM)" },
        { title: "SIH Podiums", desc: "College screening winner" },
        { title: "Quick Learner", desc: "Self-taught in React & DL" }
      ]
    }));
  }

  if (!localStorage.getItem('portfolio_education')) {
    localStorage.setItem('portfolio_education', JSON.stringify([
      {
        id: "edu-1",
        degree: "B.Tech in Artificial Intelligence & Machine Learning (CSM)",
        institution: "Narsimha Reddy Engineering College, Hyderabad",
        period: "2024 - Present (2nd Year)",
        details: "Strengthening foundational understanding of artificial neural network architectures, predictive analytics, statistics, linear algebra, and data structures. Maintaining a strong academic performance (GPA: 8.8/10)."
      },
      {
        id: "edu-2",
        degree: "Intermediate (MPC)",
        institution: "Sri Chaitanya Junior College, Hyderabad",
        period: "2022 - 2024",
        details: "Focused on Mathematics, Physics, and Chemistry. Secured 96% aggregate marks."
      },
      {
        id: "edu-3",
        degree: "High School (SSC)",
        institution: "St. Martin's High School, Hyderabad",
        period: "Graduated 2022",
        details: "Acquired strong analytical foundations. Achieved a GPA of 9.7/10."
      }
    ]));
  }

  if (!localStorage.getItem('portfolio_contact')) {
    localStorage.setItem('portfolio_contact', JSON.stringify({
      email: "gouthami.macharla@gmail.com",
      phone: "+91 98765 43210",
      linkedin: "https://linkedin.com/in/gouthami-macharla",
      github: "https://github.com/gouthami-macharla",
      location: "Hyderabad, Telangana, India"
    }));
  }

  if (!localStorage.getItem('portfolio_messages')) {
    localStorage.setItem('portfolio_messages', JSON.stringify([
      {
        id: "msg-1",
        name: "Dr. R. K. Prasad",
        email: "prasad.aiml@nrc.edu.in",
        subject: "Paper Guidance & SIH Prototyping",
        message: "Hello Gouthami, I saw your crop disease detection prototype. It is highly innovative. Let us coordinate to publish a short research paper during your upcoming semester.",
        isRead: false,
        createdAt: new Date().toISOString()
      }
    ]));
  }
};

// ----------------- Personal Info Storage -----------------
export const getPersonalInfo = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_personal'));
};

export const savePersonalInfo = (info) => {
  localStorage.setItem('portfolio_personal', JSON.stringify(info));
};

// ----------------- About Info Storage -----------------
export const getAboutInfo = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_about'));
};

export const saveAboutInfo = (info) => {
  localStorage.setItem('portfolio_about', JSON.stringify(info));
};

// ----------------- Education Storage CRUD -----------------
export const getEducationList = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_education'));
};

export const saveEducationList = (list) => {
  localStorage.setItem('portfolio_education', JSON.stringify(list));
};

export const addEducation = (edu) => {
  const list = getEducationList();
  const newEdu = { ...edu, id: 'edu-' + Date.now() };
  list.push(newEdu);
  saveEducationList(list);
  return newEdu;
};

export const updateEducation = (updatedEdu) => {
  const list = getEducationList();
  const index = list.findIndex(e => e.id === updatedEdu.id);
  if (index !== -1) {
    list[index] = updatedEdu;
    saveEducationList(list);
    return true;
  }
  return false;
};

export const deleteEducation = (id) => {
  const list = getEducationList();
  const filtered = list.filter(e => e.id !== id);
  saveEducationList(filtered);
};

// ----------------- Contact Info Storage -----------------
export const getContactInfo = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_contact'));
};

export const saveContactInfo = (info) => {
  localStorage.setItem('portfolio_contact', JSON.stringify(info));
};

// ----------------- Projects Storage CRUD -----------------
export const getProjects = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_projects'));
};

export const saveProjects = (projects) => {
  localStorage.setItem('portfolio_projects', JSON.stringify(projects));
};

export const addProject = (project) => {
  const projects = getProjects();
  const newProject = {
    ...project,
    id: 'proj-' + Date.now(),
    technologies: typeof project.technologies === 'string' 
      ? project.technologies.split(',').map(t => t.trim()) 
      : project.technologies
  };
  projects.push(newProject);
  saveProjects(projects);
  return newProject;
};

export const updateProject = (updatedProject) => {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === updatedProject.id);
  if (index !== -1) {
    projects[index] = {
      ...updatedProject,
      technologies: typeof updatedProject.technologies === 'string'
        ? updatedProject.technologies.split(',').map(t => t.trim())
        : updatedProject.technologies
    };
    saveProjects(projects);
    return true;
  }
  return false;
};

export const deleteProject = (id) => {
  const projects = getProjects();
  const filtered = projects.filter(p => p.id !== id);
  saveProjects(filtered);
};

// ----------------- Certificates Storage CRUD -----------------
export const getCertificates = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_certificates'));
};

export const saveCertificates = (certificates) => {
  localStorage.setItem('portfolio_certificates', JSON.stringify(certificates));
};

export const addCertificate = (cert) => {
  const certs = getCertificates();
  const newCert = {
    ...cert,
    id: 'cert-' + Date.now()
  };
  certs.push(newCert);
  saveCertificates(certs);
  return newCert;
};

export const updateCertificate = (updatedCert) => {
  const certs = getCertificates();
  const index = certs.findIndex(c => c.id === updatedCert.id);
  if (index !== -1) {
    certs[index] = updatedCert;
    saveCertificates(certs);
    return true;
  }
  return false;
};

export const deleteCertificate = (id) => {
  const certs = getCertificates();
  const filtered = certs.filter(c => c.id !== id);
  saveCertificates(filtered);
};

// ----------------- Achievements Storage CRUD -----------------
export const getAchievements = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_achievements'));
};

export const saveAchievements = (achievements) => {
  localStorage.setItem('portfolio_achievements', JSON.stringify(achievements));
};

export const addAchievement = (ach) => {
  const achs = getAchievements();
  const newAch = {
    ...ach,
    id: 'ach-' + Date.now()
  };
  achs.push(newAch);
  saveAchievements(achs);
  return newAch;
};

export const updateAchievement = (updatedAch) => {
  const achs = getAchievements();
  const index = achs.findIndex(a => a.id === updatedAch.id);
  if (index !== -1) {
    achs[index] = updatedAch;
    saveAchievements(achs);
    return true;
  }
  return false;
};

export const deleteAchievement = (id) => {
  const achs = getAchievements();
  const filtered = achs.filter(a => a.id !== id);
  saveAchievements(filtered);
};

// ----------------- Skills Storage CRUD -----------------
export const getSkills = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_skills'));
};

export const saveSkills = (skills) => {
  localStorage.setItem('portfolio_skills', JSON.stringify(skills));
};

// ----------------- Contact Messages Storage -----------------
export const getMessages = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('portfolio_messages'));
};

export const saveMessages = (msgs) => {
  localStorage.setItem('portfolio_messages', JSON.stringify(msgs));
};

export const addMessage = (msg) => {
  const msgs = getMessages();
  const newMsg = {
    ...msg,
    id: 'msg-' + Date.now(),
    isRead: false,
    createdAt: new Date().toISOString()
  };
  msgs.push(newMsg);
  saveMessages(msgs);
  return newMsg;
};

export const markMessageRead = (id) => {
  const msgs = getMessages();
  const index = msgs.findIndex(m => m.id === id);
  if (index !== -1) {
    msgs[index].isRead = true;
    saveMessages(msgs);
    return true;
  }
  return false;
};

export const deleteMessage = (id) => {
  const msgs = getMessages();
  const filtered = msgs.filter(m => m.id !== id);
  saveMessages(filtered);
};

// ----------------- Resume Storage -----------------
export const getResume = () => {
  const stored = localStorage.getItem('portfolio_resume');
  if (stored) return JSON.parse(stored);
  return {
    fileName: "Gouthami_Macharla_Resume.pdf",
    filePath: "/sample-resume.pdf",
    uploadedAt: new Date().toISOString()
  };
};

export const saveResume = (fileName, base64Data) => {
  const resume = {
    fileName,
    filePath: base64Data,
    uploadedAt: new Date().toISOString()
  };
  localStorage.setItem('portfolio_resume', JSON.stringify(resume));
  return resume;
};
