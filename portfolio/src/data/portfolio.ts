export const personalInfo = {
  name: "Mumeen Mohamed Salman",
  firstName: "Salman",
  tagline: "Software Engineer | Building Scalable & Smart Solutions",
  shortBio: "Turning Ideas into Reliable Software Solutions",
  email: "mohamedsalman757532426@gmail.com",
  phone: "+94757532426",
  location: "Trincomalee, Sri Lanka",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/555Salman",
    linkedin: "https://www.linkedin.com/in/mohamed-salman-82a43b263/",
  },
};

export const aboutMe = {
  paragraphs: [
    "I am a passionate Software Engineer with strong expertise in full-stack development. My journey began with Java and database systems, and it has evolved into building modern web applications using Python, React, TypeScript, Tailwind CSS, MongoDB, and PostgreSQL.",
    "I enjoy designing scalable architectures, creating responsive user interfaces, and writing clean, maintainable code. I am driven by continuous learning and always aim to build efficient, secure, and user-focused digital solutions.",
    "Currently, I work as a Software Engineer Intern at SimHealth AI, where I contribute to projects leveraging Python, FastAPI, and PostgreSQL. I'm pursuing a BSc. Engineering (Hons) in Computer Engineering at the University of Jaffna, with certifications in web development and machine learning from AWS and Johns Hopkins University.",
  ],
  funFact:
    "I enjoy implementing algorithms and system simulations to see how theoretical concepts work in real-world applications.",
};

export const skills = {
  languages: [
    { name: "Python", icon: "python" },
    { name: "Java", icon: "java" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "C/C++", icon: "cplusplus" },
    { name: "PHP", icon: "php" },
    { name: "SQL", icon: "database" },
    { name: "MATLAB", icon: "matlab" },
    { name: "Dart", icon: "dart" },
  ],
  frameworks: [
    { name: "React.js", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Node.js", icon: "nodejs" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Flutter", icon: "flutter" },
    { name: "Tailwind CSS", icon: "tailwindcss" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "HTML5", icon: "html5" },
    { name: "CSS3", icon: "css3" },
  ],
  tools: [
    { name: "Git & GitHub", icon: "git" },
    { name: "VS Code", icon: "vscode" },
    { name: "Google Colab", icon: "colab" },
    { name: "Postman", icon: "postman" },
    { name: "Wireshark", icon: "wireshark" },
    { name: "Docker", icon: "docker" },
  ],
  databases: [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MySQL", icon: "mysql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "CouchDB", icon: "couchdb" },
  ],
};

export const projects = [
  {
    title: "Image Caption Generation using Deep Learning",
    description:
      "Implemented a CNN-LSTM model integrated with Self-Attention to improve image captioning performance, leveraging CNN for image feature extraction and LSTM for sequential caption generation.",
    techStack: ["Python", "Deep Learning", "CNN", "LSTM", "Attention"],
    image: "/projects/project1.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    year: "2025",
  },
  {
    title: "Heart Disease Prediction",
    description:
      "Built and optimized predictive models using Logistic Regression, SVM, Random Forest, and KNN on the Kaggle dataset. Achieved 85% accuracy with data preprocessing, feature selection, and cross-validation.",
    techStack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    image: "/projects/project2.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    year: "2025",
  },
  {
    title: "Zoom Clone (Video Conferencing App)",
    description:
      "Real-time video conferencing platform similar to Zoom, supporting multiple participants per room with live video/audio streaming capabilities.",
    techStack: ["React", "Node.js", "WebRTC", "Socket.io"],
    image: "/projects/project3.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    year: "2025",
  },
  {
    title: "Laboratory Reservation Management System",
    description:
      "Developed a web application to manage the reservations of lab components in the university laboratory with user authentication and scheduling features.",
    techStack: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    image: "/projects/project4.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    year: "2024",
  },
  {
    title: "LEGO-Based Mobile Robot Navigation",
    description:
      "Designed and implemented a LEGO-based mobile robot that autonomously navigates a predefined circular path and identifies the structure placed in the center of the circle.",
    techStack: ["Robotics", "Sensors", "Autonomous Navigation"],
    image: "/projects/project5.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    year: "2025",
  },
  {
    title: "Dual Axial Solar Tracking System",
    description:
      "A mechanism that adjusts solar panels along both horizontal and vertical axes to continuously follow the sun's movement, maximizing solar energy capture throughout the day.",
    techStack: ["Embedded Systems", "Sensors", "Solar Energy"],
    image: "/projects/project6.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    year: "2025",
  },
  {
    title: "Smart Door Locking System",
    description:
      "An advanced security solution using digital technology (keypads, biometrics, and mobile apps) to control and monitor access to doors without traditional keys.",
    techStack: ["IoT", "Embedded Systems", "Mobile App"],
    image: "/projects/project7.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    year: "2023",
  },
  {
    title: "Movie Ticket Booking System",
    description:
      "An application that allows users to view movie schedules, select seats, and book tickets online, streamlining the ticket purchasing process for cinemas.",
    techStack: ["Java", "Swing", "OOP"],
    image: "/projects/project8.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    year: "2024",
  },
];

export const experience = [
  {
    title: "Software Engineer Intern",
    company: "SimHealth AI",
    period: "Nov 2025 – Present",
    description:
      "Contributing to AI-powered healthcare projects using Python, FastAPI, and PostgreSQL. Collaborating with the team to explore applications of generative AI and supporting innovative solutions in the AI domain.",
    type: "work" as const,
  },
];

export const education = [
  {
    title: "BSc. Engineering (Hons) in Computer Engineering",
    company: "University of Jaffna",
    period: "2022 – Present",
    description:
      "Pursuing a degree in Computer Engineering with a strong foundation in programming, systems design, data structures, algorithms, and software engineering principles.",
    type: "education" as const,
  },
];

export const research = {
  title:
    "Optimization Of Investment Return Of Multicurrency Accounts Using Agentic AI in Sri Lanka",
  period: "Jan 2025 – Present",
};

export const certifications = [
  {
    title: "Web Development",
    issuer: "Johns Hopkins University",
    year: "2024",
  },
  {
    title: "Machine Learning Foundations",
    issuer: "AWS",
    year: "2024",
  },
];

export const extracurricular = [
  "Committee Member – IET on Campus, University of Jaffna 2025/2026",
];

export const blogPosts = [
  {
    title: "Building an Image Caption Generator with CNN-LSTM and Attention",
    excerpt:
      "How I implemented a deep learning model that combines CNN for feature extraction with LSTM and Self-Attention for generating natural language descriptions of images.",
    date: "Jan 2025",
    readTime: "5 min read",
    tags: ["Deep Learning", "Python", "NLP"],
    slug: "#",
  },
  {
    title: "Predicting Heart Disease with Machine Learning: A Practical Guide",
    excerpt:
      "A walkthrough of building and comparing multiple ML models (Logistic Regression, SVM, Random Forest, KNN) to predict heart disease with 85% accuracy.",
    date: "Dec 2024",
    readTime: "4 min read",
    tags: ["Machine Learning", "Python", "Healthcare"],
    slug: "#",
  },
  {
    title: "My Journey into Agentic AI: Optimizing Multicurrency Investments",
    excerpt:
      "Exploring how autonomous AI agents can optimize investment returns across multiple currencies in the Sri Lankan financial context.",
    date: "Feb 2025",
    readTime: "6 min read",
    tags: ["Agentic AI", "Research", "Finance"],
    slug: "#",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
