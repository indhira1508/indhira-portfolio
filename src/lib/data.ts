export const profile = {
  name: "Indhira A",
  title: "Backend Developer",
  tagline:
    "Backend Developer specializing in Python, Django, REST APIs, MySQL, and scalable application development.",
  email: "indhira.a1508@gmail.com",
  phone: "+91 8610082862",
  location: "Tirupur, Tamil Nadu",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  resumeUrl: "/resume.pdf",
  status: "Available for hire",
};

export const aboutHighlights = [
  "Python Development",
  "Django Framework",
  "REST API Development",
  "MySQL Database Design",
  "Problem Solving",
  "Git & GitHub",
];

export const skillGroups = [
  {
    label: "Backend",
    endpoint: "GET /skills/backend",
    skills: ["Python", "Django", "REST APIs"],
  },
  {
    label: "Database",
    endpoint: "GET /skills/database",
    skills: ["MySQL", "SQL"],
  },
  {
    label: "Tools",
    endpoint: "GET /skills/tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    label: "Frontend",
    endpoint: "GET /skills/frontend",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    label: "Productivity",
    endpoint: "GET /skills/other",
    skills: ["Power BI", "Excel", "PowerPoint"],
  },
];

export const experience = [
  {
    role: "Backend Developer Intern",
    company: "Sun Software, Coimbatore",
    period: "January 2026 — Present",
    duration: "6 months",
    points: [
      "Developed and maintained backend modules for an ERP software application using Python and the Django framework.",
      "Designed and implemented MySQL database schemas to support core ERP modules such as inventory and billing.",
      "Built and tested RESTful APIs using Postman, ensuring reliable data exchange between frontend and backend systems.",
      "Applied Data Structures and Algorithms concepts to optimize backend logic and improve application performance.",
      "Used Git and GitHub for version control and collaborative development within the team.",
      "Collaborated with frontend developers to integrate HTML, CSS, and JavaScript-based interfaces with backend services.",
    ],
  },
];

export const project = {
  name: "Music Recommendation System Using Facial Expression Analysis",
  subtitle: "BCA Final Year Project",
  stack: ["Python", "OpenCV", "Machine Learning"],
  description:
    "A Python-based application that detects a user's emotion in real time through facial expression analysis and maps it to a personalized music recommendation.",
  features: [
    "Real-time emotion detection via webcam input",
    "Facial expression classification (happy, sad, neutral, and more)",
    "Emotion-to-genre/playlist recommendation engine",
    "Dataset training and model evaluation for accuracy",
    "User preference and song-mapping data management",
  ],
  githubUrl: "https://github.com/",
  demoUrl: "#",
};

export const education = {
  institution: "KSG College of Arts & Science",
  degree: "Bachelor of Computer Applications",
  cgpa: "9.2",
  scale: "10",
};

export const achievements = [
  {
    title: "Digital Literacy Recognition",
    description:
      "Appreciated for exceptional proficiency in digital tools and resources, enhancing productivity and communication in projects.",
  },
  {
    title: "NSS Swachh Bharat Mission Extension Activity",
    description:
      "Successfully led community initiatives promoting cleanliness and environmental awareness, engaging volunteers and driving positive social impact.",
  },
];

export const terminalLines = [
  { prompt: true, text: "curl https://api.indhira.dev/v1/profile" },
  { prompt: false, text: '{ "role": "Backend Developer",' },
  { prompt: false, text: '  "stack": ["Python", "Django", "MySQL"],' },
  { prompt: false, text: '  "status": "200 OK",' },
  { prompt: false, text: '  "available_for_hire": true }' },
];

export const navLinks = [
  { label: "About", href: "#about", endpoint: "GET /about" },
  { label: "Skills", href: "#skills", endpoint: "GET /skills" },
  { label: "Experience", href: "#experience", endpoint: "GET /experience" },
  { label: "Projects", href: "#projects", endpoint: "GET /projects" },
  { label: "Education", href: "#education", endpoint: "GET /education" },
  { label: "Contact", href: "#contact", endpoint: "POST /contact" },
];
