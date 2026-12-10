export const PORTFOLIO_DATA = {
  identity: {
    monogram: 'AK',
    name: 'Arun Karthickeyan E',
    role: 'Computer Science Student · Aspiring Full Stack Developer',
    location: 'Tamil Nadu, India',
    availability: 'Available for opportunities',
    email: 'arunkarthickeyaneak@gmail.com',
    tagline: 'Combining software engineering with UI/UX sensibility to build intuitive web applications.',
    socials: {
      github: 'https://github.com/ArunkarthickeyanE',
      linkedin: 'https://www.linkedin.com/in/arunkarthickeyan',
    },
    // Set VITE_FORMSPREE_ENDPOINT in .env to enable direct form submission.
    formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    label: "HELLO, I'M",
    heading: 'Arun Karthickeyan E',
    headline: 'Computer Science Student & Aspiring Full Stack Developer.',
    supportingText:
      'Third-year Computer Science Engineering student with hands-on MERN stack experience—combining a software engineering mindset with UI/UX design sensibility to build functional, intuitive, and visually appealing web applications.',
  },

  about: {
    intro:
      'Third-year Computer Science Engineering student at Mahendra Engineering College with hands-on experience in MERN stack development and a strong foundation in HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB.',
    philosophy:
      'Skilled in creative problem-solving, developing responsive and user-friendly web applications, and collaborating with teams to transform requirements into practical solutions.',
    interests:
      'MERN stack engineering, UI/UX design sensibility, Data Structures & Algorithms, and learning emerging web & AI technologies.',
    goals:
      'Eager to contribute to innovative software development projects and grow alongside product-focused engineering teams.',
    strengths: [
      'Creative problem-solving',
      'Quick learner and adaptable',
      'Time management and commitment to learning',
      'Teamwork and collaboration',
      'UI/UX design sensibility',
    ],
    cards: [
      {
        title: 'Education',
        subtitle: 'B.E. Computer Science and Engineering',
        detail: 'Mahendra Engineering College (2024–2028) — CGPA: 8.54.',
        icon: 'GraduationCap',
      },
      {
        title: 'Development Focus',
        subtitle: 'MERN Stack & Full-Stack Web',
        detail: 'Building responsive React interfaces backed by Node.js, Express.js, MongoDB & MySQL.',
        icon: 'Code2',
      },
      {
        title: 'Creative Interests',
        subtitle: 'UI/UX & Design Thinking',
        detail: '2nd Prize winner in UI/UX (WANO FEST 2026) and Hackathon problem solving.',
        icon: 'Sparkles',
      },
    ],
  },

  skillCategories: [
    {
      category: 'Frontend',
      description: 'Crafting responsive, accessible, and user-friendly interfaces.',
      accent: 'indigo',
      skills: [
        { name: 'HTML', tag: 'Semantic Markup' },
        { name: 'CSS', tag: 'Modern Styling & Glass UI' },
        { name: 'JavaScript', tag: 'ES6+ & Async Logic' },
        { name: 'React.js', tag: 'Component Architecture' },
        { name: 'Responsive Web Design', tag: 'Mobile-First Layouts' },
      ],
    },
    {
      category: 'Backend & Programming',
      description: 'Building REST APIs, authentication, and core OOP logic.',
      accent: 'cyan',
      skills: [
        { name: 'Node.js', tag: 'Server Runtime' },
        { name: 'Express.js', tag: 'Routing & Middleware' },
        { name: 'REST APIs', tag: 'Structured Endpoints' },
        { name: 'Java (OOP)', tag: 'NPTEL 86%' },
        { name: 'C', tag: 'Infosys Springboard' },
        { name: 'Python (Basics)', tag: 'Scripting & Fundamentals' },
      ],
    },
    {
      category: 'Database',
      description: 'Modeling relational and document data with integrity.',
      accent: 'violet',
      skills: [
        { name: 'MongoDB', tag: 'NoSQL Document Store' },
        { name: 'MySQL', tag: 'Relational Schemas' },
      ],
    },
    {
      category: 'Core CS & Tools',
      description: 'Problem-solving fundamentals, version control, and design.',
      accent: 'indigo',
      skills: [
        { name: 'Data Structures & Algorithms', tag: 'Core CS & Problem Solving' },
        { name: 'Git', tag: 'Version Control' },
        { name: 'GitHub', tag: 'Collaboration & Hosting' },
        { name: 'UI/UX Design', tag: 'User-Centered Interfaces' },
        { name: 'AI Tools', tag: 'Modern Workflow Integration' },
      ],
    },
  ],

  projects: [
    {
      id: 'online-complaint-registration',
      title: 'Online Complaint Registration System',
      category: 'Full-Stack · MERN',
      year: '2026',
      shortDescription:
        'A full-stack MERN platform enabling users to register complaints, track live status updates, and communicate with support agents.',
      fullDescription:
        'Developed an Online Complaint Registration System that enables users to register complaints, track their status, and communicate with support agents through a user-friendly platform. Implemented role-based access, real-time chat, and notifications using the MERN stack with JWT authentication and REST APIs.',
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'REST APIs'],
      highlights: [
        'Role-based access control for users and support agents',
        'Real-time chat and notification workflow for issue resolution',
        'Secure JWT authentication with structured RESTful APIs',
      ],
      githubUrl: 'https://github.com/ArunkarthickeyanE/OnlineComplainRegisteration',
      demoStatus: 'GitHub Repository',
      mockupType: 'complaint',
      screenshots: [
        { src: '/projects/complaint/admin-overview.jpg', label: 'Admin Panel' },
        { src: '/projects/complaint/register.jpg', label: 'Register' },
        { src: '/projects/complaint/agent-workspace.jpg', label: 'Agent View' },
        { src: '/projects/complaint/user-governance.jpg', label: 'Roles' },
      ],
    },
    {
      id: 'skill-swap',
      title: 'SkillSwap Platform',
      category: 'Full-Stack · MySQL',
      year: '2026',
      shortDescription:
        'A peer-to-peer skill exchange platform where users share skills, discover learning opportunities, and connect via exchange requests.',
      fullDescription:
        'Developed a SkillSwap Platform that enables users to share their skills, discover learning opportunities, and connect with others through skill exchange requests. Implemented user authentication, skill matching, request management, and notifications using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
      highlights: [
        'User authentication and personalized skill profile management',
        'Skill matching engine and structured exchange request workflow',
        'Relational MySQL database backing requests and notifications',
      ],
      githubUrl: 'https://github.com/ArunkarthickeyanE/Skill_Swap',
      demoStatus: 'GitHub Repository',
      mockupType: 'skillswap',
      screenshots: [
        { src: '/projects/skillswap/marketplace.png', label: 'Marketplace' },
        { src: '/projects/skillswap/dashboard.png', label: 'Dashboard' },
        { src: '/projects/skillswap/proposals.png', label: 'Proposals' },
        { src: '/projects/skillswap/admin-panel.png', label: 'Admin Panel' },
      ],
    },
    {
      id: 'online-banking-system',
      title: 'Online Banking System (Mahee Bank)',
      category: 'Full-Stack · Banking',
      year: '2026',
      shortDescription:
        'A secure online banking portal featuring customer dashboards, fund transfers, deposit/withdrawal workflows, and an administrator control panel.',
      fullDescription:
        'Built an end-to-end Online Banking Management System (Mahee Bank) with role-based portals for customers and administrators. Includes encrypted session login, real-time account balance & transaction history, money transfers, beneficiary management, alerts, and admin account freeze/activate governance.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
      highlights: [
        'Customer banking dashboard with balance overview, transfers, deposits, withdrawals & alerts',
        'Administrator control panel with live transaction stream and account freeze/activate controls',
        'Role-based authentication portal for Customer, Bank Manager, and Admin workflows',
      ],
      githubUrl: 'https://github.com/ArunkarthickeyanE/online-banking-management-system',
      demoStatus: 'GitHub Repository',
      mockupType: 'banking',
      screenshots: [
        { src: '/projects/banking/customer-dashboard.jpg', label: 'Dashboard' },
        { src: '/projects/banking/admin-dashboard.png', label: 'Admin Panel' },
        { src: '/projects/banking/account-management.png', label: 'Accounts' },
        { src: '/projects/banking/login-portal.png', label: 'Login' },
      ],
    },
  ],

  experiences: [
    {
      organization: 'SmartBridge Educational Services (Through MySkillWallet)',
      position: 'Full Stack Development (MERN) Virtual Internship',
      duration: 'July 06 – August 06, 2026',
      location: 'Virtual Internship',
      responsibilities: [
        'Participated in structured training sessions covering MongoDB, Express.js, React.js, and Node.js.',
        'Gained hands-on experience in frontend development, backend programming, and database management.',
        'Learned to develop REST APIs, implement authentication, and integrate frontend and backend components.',
      ],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
      achievements: [
        'Applied full-stack concepts through practical exercises and project-based learning under mentor guidance.',
      ],
    },
  ],

  education: {
    degree: 'B.E. – Computer Science and Engineering',
    institution: 'Mahendra Engineering College',
    duration: '2024 — 2028',
    cgpa: 'CGPA: 8.54',
    school: 'The Vijay Millennium School — Class XII (Score: 76%)',
    highlights: [
      'Third-year undergraduate focusing on Full-Stack Web Development (MERN), Data Structures & Algorithms, OOP in Java, and UI/UX Design.',
    ],
    credentials: [
      {
        type: 'Award · 2nd Prize',
        title: 'BIT Hackathon 2025',
        issuer: 'Bannari Amman Institute of Technology, Erode',
        year: '2025',
      },
      {
        type: 'Award · 2nd Prize',
        title: 'WANO FEST 2026 (UI/UX)',
        issuer: 'Sri Sai Ranganathan College of Engineering, Coimbatore',
        year: '2026',
      },
      {
        type: 'Certification · 86%',
        title: 'Java Programming — NPTEL',
        issuer: 'NPTEL Certified Course',
        year: '2026',
      },
      {
        type: 'Certification · 82%',
        title: 'Internet of Things — NPTEL',
        issuer: 'NPTEL Certified Course',
        year: '2026',
      },
      {
        type: 'Certification',
        title: 'React JS & Data Analytics Essentials',
        issuer: 'Scaler (React JS) · Cisco (Data Analytics Essentials)',
        year: '2026',
      },
      {
        type: 'Certification & Events',
        title: 'C & Python · VIZORA ’26 & TCS iON AI Hackathon',
        issuer: 'Infosys Springboard · Mahendra Engineering College · TCS iON',
        year: '2026',
      },
    ],
  },

  services: [
    {
      title: 'Frontend Development',
      description:
        'Responsive, user-friendly React interfaces built with clean HTML, CSS, JavaScript, and purposeful motion.',
      technologies: ['React.js', 'JavaScript', 'HTML & CSS', 'Responsive Design'],
      icon: 'Layout',
    },
    {
      title: 'Full-Stack Development',
      description:
        'End-to-end MERN and Node.js/MySQL applications featuring JWT authentication, REST APIs, and real-time workflows.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
      icon: 'Layers',
    },
    {
      title: 'UI/UX Design',
      description:
        'User-centered interfaces and visual systems that balance clarity, usability, and modern aesthetic craft.',
      technologies: ['UI/UX Design', 'Prototyping', 'Wireframing', 'Design Thinking'],
      icon: 'PenTool',
    },
  ],
};
