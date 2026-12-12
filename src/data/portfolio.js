/**
 * Centralized Portfolio Content
 * -----------------------------
 * Edit all personal information, links, skills, projects, experience,
 * education, and certifications from this single file.
 */

export const portfolioData = {
  personal: {
    name: 'Adepu Manoj',
    initials: 'AM',
    role: 'Software Engineer',
    typingTitles: [
      'Full-Stack Developer',
      1800,
      'MERN Stack Developer',
      1800,
      'AI Application Builder',
      1800,
    ],
    tagline:
      'Building scalable full-stack web applications and intelligent AI systems with clean architecture, secure APIs, and modern user experiences.',
    // Set to `${import.meta.env.BASE_URL}resume.pdf` once you place resume.pdf inside the public/ folder.
    resumeUrl: null,
    // Set to an imported image or `${import.meta.env.BASE_URL}profile.jpg` once you add your profile photo.
    profileImage: `${import.meta.env.BASE_URL}profile.jpg`,
    location: 'Hyderabad, India',
    availability: 'Open to Software Engineering & AI Internships / Full-Time Roles',
  },

  social: {
    email: 'manojadepu1720@gmail.com',
    phone: '+91 7780215390',
    phoneHref: 'tel:+917780215390',
    linkedin: 'https://linkedin.com/in/manoj-adepu-4a32a2206',
    github: 'https://github.com/Manojadepu17',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    careerObjective:
      'Aspiring Full-Stack Developer and AI Application Builder pursuing a B.Tech in Information Technology (2023–2027). Passionate about engineering reliable MERN stack applications, secure RESTful backends, and practical AI solutions powered by computer vision and Retrieval-Augmented Generation (RAG). Focused on writing clean, maintainable code and delivering measurable real-world impact.',
    highlights: [
      { label: 'Focus Areas', value: 'Full-Stack & Applied AI' },
      { label: 'Core Stack', value: 'MERN, Python & SQL' },
      { label: 'Degree', value: 'B.Tech IT (2023–2027)' },
    ],
  },

  education: [
    {
      id: 'btech',
      degree: 'B.Tech – Information Technology',
      institution: 'TKR College of Engineering and Technology',
      period: '2023–2027',
      current: true,
    },
    {
      id: 'intermediate',
      degree: 'Intermediate – MPC',
      institution: 'Srichaitanya Junior College',
      period: '2021–2023',
      current: false,
    },
    {
      id: 'ssc',
      degree: 'SSC',
      institution: 'Paramita Learners Foundation',
      period: '2020–2021',
      current: false,
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      title: 'Languages',
      skills: ['JavaScript', 'Python', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      skills: ['React.js', 'HTML5', 'CSS3', 'Responsive Web Design'],
    },
    {
      id: 'backend',
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'CRUD Operations'],
    },
    {
      id: 'databases',
      title: 'Databases',
      skills: ['MongoDB', 'MySQL', 'Database Schema Design'],
    },
    {
      id: 'security',
      title: 'Security',
      skills: [
        'JWT Authentication',
        'OTP Verification',
        'Role-Based Access Control',
        'Session Management',
      ],
    },
    {
      id: 'testing-tools',
      title: 'Testing and Tools',
      skills: ['Postman', 'pytest', 'Git', 'GitHub', 'VS Code'],
    },
    {
      id: 'deployment',
      title: 'Deployment',
      skills: ['Docker', 'Vercel', 'Render'],
    },
  ],

  projects: [
    {
      id: 'visiondesk-ai',
      title: 'VisionDesk AI',
      subtitle: 'AI-Powered Visual Data Analytics and BI Platform',
      date: 'August 2026',
      description:
        'A multimodal workplace safety and business intelligence platform combining custom YOLOv8 computer vision with a LangGraph RAG agent and Gemini AI for real-time PPE compliance detection and automated reporting.',
      technologies: [
        'Python',
        'YOLOv8',
        'OpenCV',
        'LangGraph',
        'ChromaDB',
        'Gemini API',
        'Streamlit',
      ],
      features: [
        'Custom-trained YOLOv8 model detects missing protective equipment such as helmets.',
        'PDF/TXT/DOCX document pipeline feeding a ChromaDB knowledge base.',
        'Semantic search over workplace safety manuals.',
        'LangGraph RAG agent combines visual detections with policy documents.',
        'Streamlit dashboard with scan history and feedback tracking.',
        'Automated PDF compliance reports.',
        'Six pytest tests.',
      ],
      githubUrl: 'https://github.com/Manojadepu17/VisionDesk-AI',
      liveUrl: null,
    },
    {
      id: 'digital-doc-verification',
      title: 'Digital Documentation and Identity Verification System',
      subtitle: 'Secure Full-Stack Document & Identity Workflow Platform',
      date: 'April 2026',
      description:
        'A full-stack web application that digitizes manual document workflows with OTP-based identity authentication, role-based access control, electronic signatures, and real-time verification tracking.',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MySQL',
        'REST APIs',
      ],
      features: [
        'Digitizes manual document workflows.',
        'OTP authentication.',
        'Role-based access control.',
        'Electronic signatures.',
        'Real-time document tracking.',
        'MySQL database schema for user roles, document transactions, and verification logs.',
      ],
      githubUrl: 'https://github.com/Manojadepu17/digital-document-verification',
      liveUrl: null,
    },
    {
      id: 'mini-crm',
      title: 'Mini CRM',
      subtitle: 'Full-Stack Lead & Sales Pipeline Management Application',
      date: 'February 2026',
      description:
        'A responsive MERN-stack CRM built for managing leads and sales pipelines, featuring JWT authentication, password hashing, search and filtering, interaction tracking, and an analytics dashboard.',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
      ],
      features: [
        'Lead and sales pipeline management.',
        'Search and filtering.',
        'Analytics dashboard.',
        'JWT-based sessions.',
        'Password hashing.',
        'MongoDB schemas for lead profiles and interaction histories.',
        'Responsive React interface.',
      ],
      githubUrl: 'https://github.com/Manojadepu17/Mini-CRM',
      liveUrl: 'https://future-fs-02-tan.vercel.app',
    },
  ],

  experience: [
    {
      id: 'infosys-springboard',
      role: 'Artificial Intelligence Intern',
      organization: 'Infosys Springboard',
      date: 'August 2026',
      responsibilities: [
        'Built VisionDesk AI, a multimodal workplace-safety platform.',
        'Developed PPE violation detection for images and videos using a custom-trained YOLOv8 model.',
        'Developed a RAG compliance agent using LangGraph, ChromaDB, and Google Gemini.',
        'Created a Streamlit dashboard with automated PDF compliance reports.',
      ],
    },
    {
      id: 'future-interns',
      role: 'Full Stack Web Development Intern',
      organization: 'Future Interns',
      date: 'February 2026',
      responsibilities: [
        'Designed and integrated RESTful APIs for CRUD operations, lead management, and authentication in a Mini CRM.',
        'Built a responsive portfolio website.',
        'Used Git and GitHub for version control.',
      ],
    },
  ],

  certifications: [
    {
      id: 'servicenow-cis',
      title: 'ServiceNow Certified Implementation Specialist, Data Foundations',
      issuer: 'ServiceNow',
      date: 'July 2026',
    },
    {
      id: 'salesforce-agentforce',
      title: 'Salesforce Certified Agentforce Specialist',
      issuer: 'Salesforce',
      date: 'December 2025',
    },
    {
      id: 'ibm-genai',
      title: 'Introduction to Generative AI (MDL-388)',
      issuer: 'IBM SkillsBuild',
      date: 'August 2025',
    },
  ],
};
