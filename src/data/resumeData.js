// ============================================================
//  resumeData.js  –  All content extracted from Ajmal's resume
// ============================================================

export const personalInfo = {
  name: "S A Mohammad Ajmal Faris",
  shortName: "Ajmal Faris",
  initials: "AF",
  title: "Full Stack Developer · MERN Stack · Software Engineer",
  location: "Dubai, UAE",
  phone: "+971 52 891 2126",
  email: "ajmalfaris753@gmail.com",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  available: true,
  summary:
    "Computer Science Engineer with 2 live production e-commerce deployments. I architect RESTful APIs, responsive React UIs, MongoDB databases, and secure payment integrations — shipping real products that serve real customers.",
};

export const stats = [
  { num: "2+", label: "Live Apps" },
  { num: "2yr", label: "Exp." },
  { num: "MERN", label: "Stack" },
];

export const skills = [
  { name: "JavaScript (ES6+)", pct: 90 },
  { name: "HTML5 / CSS3", pct: 92 },
  { name: "React.js / Redux", pct: 88 },
  { name: "Node.js / Express.js", pct: 87 },
  { name: "RESTful API Design", pct: 88 },
  { name: "MongoDB / Atlas", pct: 85 },
  { name: "Tailwind CSS", pct: 84 },
  { name: "PostgreSQL", pct: 72 },
  { name: "Git / GitHub", pct: 83 },
  { name: "Python", pct: 70 },
];

export const techChips = [
  "React.js", "Redux", "Node.js", "Express.js", "MongoDB", "MongoDB Atlas",
  "Mongoose ODM", "PostgreSQL", "JavaScript ES6+", "HTML5", "CSS3",
  "Tailwind CSS", "Responsive Design", "JWT / Session Auth", "RESTful APIs",
  "Paytabs", "MVC Architecture", "CRUD Operations", "OOP", "Git", "GitHub",
  "npm", "Postman", "VS Code", "Agile / Scrum", "SDLC", "QA / UAT",
  "CRM Platforms", "Python", "Machine Learning", "Data Structures",
];

export const experience = [
  {
    role: "Business Development Executive",
    company: "Sixty-Four Promotional Gifts LLC",
    location: "Dubai, UAE",
    dates: "Nov 2023 – Oct 2025",
    bullets: [
      "Managed B2B client pipelines and CRM platforms, applying data analytics to track KPIs and drive revenue growth",
      "Coordinated with IT, design, and operations teams to deliver tech-enabled solutions, bridging business and technical requirements",
      "Automated account workflows using CRM tools, improving client retention and operational efficiency",
      "Developed strong stakeholder communication, negotiation, and requirements-gathering skills transferable to software engineering roles",
    ],
    badges: [
      { label: "CRM Platforms", cls: "indigo" },
      { label: "B2B Pipeline", cls: "pink" },
      { label: "Data Analytics", cls: "cyan" },
      { label: "Stakeholder Mgmt", cls: "amber" },
    ],
  },
  {
    role: "Business Development Trainee",
    company: "Skolar Edtech Pvt. Ltd.",
    location: "Bangalore, India",
    dates: "Aug 2023 – Oct 2023",
    bullets: [
      "Advised prospective students on technical programs including software development, data science, and emerging technologies",
      "Managed lead pipelines using CRM tools, conducted outreach campaigns, and supported technical admissions workflow",
    ],
    badges: [
      { label: "EdTech", cls: "indigo" },
      { label: "Lead Management", cls: "cyan" },
      { label: "CRM Tools", cls: "amber" },
    ],
  },
];

export const projects = [
  {
    emoji: "🌸",
    name: "Anjum Aromatics",
    url: "https://anjumaromatics.com",
    year: "2024",
    desc: "Full-stack e-commerce platform deployed to live production, handling real customer transactions with RESTful APIs, user authentication, and optimized MongoDB Atlas cloud database.",
    stack: ["HTML5", "CSS3", "JavaScript", "Express.js", "Node.js", "MongoDB Atlas"],
  },
  {
    emoji: "🪵",
    name: "Royal Sandalwood",
    url: "https://www.royalsandalwood.com",
    year: "2024–2025",
    desc: "Production-grade MERN stack e-commerce app with React component library, Redux state management, Paytabs payment gateway integration, and full QA/UAT validation cycles.",
    stack: ["React.js", "Redux", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Paytabs"],
  },
];

export const education = {
  degree: {
    icon: "🎓",
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    institution: "Shree Devi Institute of Technology, Mangalore",
    university: "Visvesvaraya Technological University (VTU)",
    year: "Graduated: 2023",
  },
  certifications: [
    {
      title: "The Complete Full Stack Web Development Bootcamp",
      source: "Udemy",
      detail: "React, Node.js, Express, and MongoDB through real-world projects",
    },
    {
      title: "MERN Stack Web Development",
      source: "Intensive Training Program",
      detail: "6+ months hands-on project delivery",
    },
    {
      title: "Machine Learning Internship",
      source: "Pragmatic Embd Solutions, Bangalore (2022)",
      detail: "Python, feature engineering, model training",
    },
    {
      title: "Beta Blue Foundation Workshop",
      source: "Workshop",
      detail: "Python Basics, Machine Learning, Data Science",
    },
  ],
};

export const languages = [
  { flag: "🇬🇧", name: "English", cls: "lang-en" },
  { flag: "🇮🇳", name: "Hindi", cls: "lang-hi" },
  { flag: "🌴", name: "Malayalam", note: "Mother Tongue", cls: "lang-ml" },
];

export const contactInfo = [
  { icon: "✉️", cls: "indigo", label: "Email", val: "ajmalfaris753@gmail.com", href: "mailto:ajmalfaris753@gmail.com" },
  { icon: "📱", cls: "pink", label: "Phone", val: "+971 52 891 2126", href: "tel:+971528912126" },
  { icon: "📍", cls: "cyan", label: "Location", val: "Dubai, UAE", href: "#" },
  { icon: "💼", cls: "amber", label: "Availability", val: "Open to opportunities", href: "#" },
];

export const marqueeItems = [
  "Full Stack Developer ", "Front End Developer", "Mern Stack", "Software Engineer",
];
