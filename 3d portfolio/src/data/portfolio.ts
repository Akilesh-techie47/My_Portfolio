export const portfolio = {
  name: "Akilesh Dhanabalan",
  role: "AI Full-Stack Developer & Engineering Undergraduate",
  location: "Salem, Tamil Nadu, India",
  tagline:
    "I engineer full-stack software systems and intelligent system layers. Specialist in Web Application Architectures (React, Node, FastAPI) and native Android Application Components. Driven by high-performance algorithmic optimization and continuous integration.",
  about: [
    "B.Tech Computer Science and Business Systems undergraduate with hands-on experience building AI-driven solutions and production-ready architectures.",
    "Connects optimized backend servers with robust user interfaces — from complex databases to scalable APIs to clean OOP code.",
  ],
  stats: [
    "2+ Years AI & Web Development Experience",
    "Multi-Stack: Python, Java, C++, JavaScript",
  ],
  skills: {
    "Web Development": [
      "React",
      "Node.js & Express.js",
      "FastAPI",
      "Responsive UI/UX",
      "RESTful APIs",
    ],
    "Android App Development": [
      "Android Studio",
      "Java",
      "App Component Lifecycle",
      "UI Framework Integration",
      "Device Layout Optimization",
    ],
    "AI Orchestration & Tools": [
      "LangChain",
      "ChromaDB Vector Search",
      "Gemini API",
      "MongoDB Atlas & SQLite",
      "Git/GitHub",
    ],
  } as Record<string, string[]>,
  projects: [
    {
      title: "Restaurant Ordering Platform",
      desc: "Full-featured restaurant management system with online ordering, menu management, and customer reviews.",
      tags: ["React", "Node.js", "Restaurant", "E-Commerce"],
      link: "https://demo-restaurant-keen-bunny-15.netlify.app/",
    },
    {
      title: "Cafe Management System",
      desc: "Modern cafe ordering platform with inventory tracking, staff management, and real-time order updates.",
      tags: ["React", "Node.js", "Cafe", "Dashboard"],
      link: "https://cafe-demo-celadon-sprite-bba7d5.netlify.app",
    },
    {
      title: "Car Dealer Showroom",
      desc: "Responsive car dealership website featuring vehicle inventory, specifications, and booking system.",
      tags: ["React", "Next.js", "Showroom", "E-Commerce"],
      link: "https://cardealer-demo-zingy-macaron-3632da.netlify.app/",
    },
    {
      title: "Gym Membership Portal",
      desc: "Comprehensive gym management platform with membership tiers, class schedules, and trainer booking.",
      tags: ["React", "Node.js", "Fitness", "Membership"],
      link: "https://gyms-demo-quiet-custard-a0e97e.netlify.app/",
    },
    {
      title: "Full-Stack E-Commerce Platform",
      desc: "Complete online commerce platform with role-based routing, admin dashboards, and transaction management.",
      tags: ["React", "Node.js", "REST API", "Dashboard"],
    },
    {
      title: "Project Echo — AI Digital Twin",
      desc: "End-to-end RAG architecture with professor-persona conversational behavior, automated testing, and knowledge indexing.",
      tags: ["FastAPI", "ChromaDB", "LangChain", "Ollama"],
    },
    {
      title: "Multi-Modal Claim Verification Engine",
      desc: "Algorithmic evaluation system parsing text and images together under competition time constraints.",
      tags: ["Gemini API", "Multi-Modal", "Python"],
    },
    {
      title: "Desktop Inventory Management App",
      desc: "Local commercial terminal with user verification, spreadsheet connectivity, and visual telemetry graphing.",
      tags: ["CustomTkinter", "SQLite", "Matplotlib", "Excel"],
    },
  ],
  achievements: [
    { title: "HackerRank Java, Python, C++ Gold Badge" },
    { title: "IAMNEO Best Performer" },
    { title: "Cisco Python Essentials 1" },
    { title: "Incursion CTF — Top 10, KIOT TechTastic Association" },
  ],
  experience: [
    {
      date: "Jan 2026 – Present",
      title: "GenAI App Development Builder (Part-time)",
      org: "Independent Startup Collaboration",
      desc: "Building scalable web pipelines, testing AI capabilities, engineering an orchestration-based personal assistant.",
    },
    {
      date: "Dec 2025 – Present",
      title: "Web Development Intern (Freelance)",
      org: "Interface Performance Calibration",
      desc: "Deployed e-commerce platforms and secure portfolios; resolved database runtime issues.",
    },
    {
      date: "Dec 2025 – Jan 2026",
      title: "Web Development Intern",
      org: "Thiranex Internship Track",
      desc: "Built responsive interfaces, improved load speeds, applied maintainable design methodologies.",
    },
    {
      date: "Aug 2024",
      title: "Java Programming Intern",
      org: "Core OOP Application Matrix",
      desc: "Practiced encapsulation patterns, exception handling, debugged tasks in agile workflows.",
    },
  ],
  education: [
    {
      date: "2024 – 2028",
      title: "B.Tech — Computer Science & Business Systems",
      org: "Knowledge Institute of Technology",
    },
    {
      date: "Feb 2026 – Present",
      title: "Tech Trio Professional Course",
      org: "Cybernaut Edtech Intensive",
    },
    {
      date: "Concurrent",
      title: "Android Application Development Lab",
      org: "Collaborative Native Space",
    },
  ],
  contact: {
    email: "dakilesh2006@gmail.com",
    linkedin: "https://www.linkedin.com/in/akilesh-dhanabalan-5a7575258",
    github: "https://github.com/Akilesh-techie47",
    whatsapp: "https://wa.me/91XXXXXXXXX",
  },
};

export type ZoneId =
  | "about"
  | "skills"
  | "projects"
  | "achievements"
  | "timeline"
  | "contact"
  | "plaza";

export type Zone = {
  id: ZoneId;
  label: string;
  section: string;
  position: [number, number];
  radius: number;
};

export const ZONES: Zone[] = [
  { id: "plaza", label: "Signpost Plaza", section: "Intro", position: [0, 0], radius: 6 },
  { id: "about", label: "The Cabin", section: "About", position: [-22, -18], radius: 7 },
  { id: "skills", label: "Glowing Grove", section: "Skills", position: [24, -16], radius: 8 },
  { id: "projects", label: "Workshop Row", section: "Projects", position: [26, 18], radius: 9 },
  {
    id: "achievements",
    label: "Trophy Totems",
    section: "Achievements",
    position: [-26, 16],
    radius: 7,
  },
  { id: "timeline", label: "Ring Tower", section: "Experience & Education", position: [0, -30], radius: 8 },
  { id: "contact", label: "Harbor Campfire", section: "Contact", position: [0, 30], radius: 7 },
];

export const WORLD_HALF = 42;
