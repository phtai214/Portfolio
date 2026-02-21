import { Project, Skill, Education, PersonalInfo } from "./types";

// Personal Information
export const personalInfo: PersonalInfo = {
  name: "Nguyễn Phước Tài",
  title: "Software Engineer Intern",
  bio: "Passionate software engineer with hands-on experience in full-stack development. Skilled in building scalable web applications and mobile apps using modern technologies. Team leader with proven ability to optimize performance and deliver high-quality solutions.",
  email: "taiph214@gmail.com",
  phone: "0933681915",
  location: "Ho Chi Minh City, Vietnam",
  social: {
    github: "https://github.com/phtai214",
    linkedin: "https://linkedin.com/in/phước-tài-0201k04",
  },
  resumeUrl: "/resume.pdf",
  available: true,
};

// Projects
export const projects: Project[] = [
  {
    id: "jollibee-clone",
    title: "Jollibee Website Clone",
    date: "May 2025 - Aug 2025",
    role: "Backend Developer & Team Leader",
    teamSize: "4 members",
    thumbnail: "https://via.placeholder.com/800x600/FF0000/FFFFFF?text=Jollibee+Clone",
    description: "Full-featured fast food restaurant website with admin dashboard, product management, and customer ordering system",
    features: [
      "Admin dashboard for product and order management",
      "Product catalog with advanced filtering and search",
      "Shopping cart with session persistence",
      "Email notification system for orders",
      "VNPay payment integration",
      "Voucher and promotion system",
      "RESTful API architecture",
    ],
    tech: ["ASP.NET Core MVC", "C#", "SQL Server", "Bootstrap", "jQuery", "Entity Framework"],
    metrics: {
      performance: "20% faster query optimization",
      improvement: "Reduced page load time by optimizing database queries",
    },
    github: "https://github.com/phtai214/JollibeeClone",
    category: "Web Development",
  },
  {
    id: "sneakers-app",
    title: "Shoe Selling Mobile App",
    date: "Jan 2025 - Apr 2025",
    role: "Mobile Developer & Team Leader",
    teamSize: "3 members",
    thumbnail: "https://via.placeholder.com/800x600/8B5CF6/FFFFFF?text=Sneakers+App",
    description: "Cross-platform mobile e-commerce application for sneakers with real-time features and Firebase integration",
    features: [
      "User authentication and profile management",
      "Real-time product catalog with Firebase",
      "Shopping cart and wishlist functionality",
      "Order tracking and history",
      "Push notifications for order updates",
      "Image upload and management",
      "Responsive Material Design UI",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Material Design", "Provider", "Cloud Firestore"],
    metrics: {
      stability: "99% app stability",
      users: "Real-time synchronization for multiple users",
    },
    github: "https://github.com/phtai214/SneakersApp_Flutter",
    category: "Mobile Development",
  },
  {
    id: "juno-handbag",
    title: "Handbag E-Commerce Website",
    date: "Sep 2024 - Dec 2024",
    role: "Frontend Developer & Team Leader",
    teamSize: "4 members",
    thumbnail: "https://via.placeholder.com/800x600/10B981/FFFFFF?text=Juno+Handbag",
    description: "Modern e-commerce platform for luxury handbags with responsive design and seamless user experience",
    features: [
      "Responsive UI with Tailwind CSS",
      "Product browsing with filters and sorting",
      "Shopping cart with real-time updates",
      "RESTful API integration",
      "Secure checkout flow",
      "User authentication and authorization",
      "Optimized MySQL queries for performance",
    ],
    tech: ["React", "JavaScript", "Node.js", "Express", "MySQL", "Tailwind CSS", "REST API"],
    metrics: {
      performance: "Optimized database queries",
      improvement: "Improved load times with efficient API calls",
    },
    github: "https://github.com/phtai214/Juno_Client",
    category: "Web Development",
  },
];

// Skills
export const skills: Skill[] = [
  // Frontend
  { name: "React", level: 85, category: "Frontend", relatedProjects: ["juno-handbag"] },
  { name: "TypeScript", level: 80, category: "Frontend", relatedProjects: [] },
  { name: "Tailwind CSS", level: 85, category: "Frontend", relatedProjects: ["juno-handbag"] },
  { name: "Flutter", level: 82, category: "Frontend", relatedProjects: ["sneakers-app"] },
  { name: "HTML/CSS", level: 90, category: "Frontend", relatedProjects: ["jollibee-clone", "juno-handbag"] },
  { name: "JavaScript", level: 85, category: "Frontend", relatedProjects: ["juno-handbag"] },
  { name: "Bootstrap", level: 80, category: "Frontend", relatedProjects: ["jollibee-clone"] },
  
  // Backend
  { name: "Node.js", level: 80, category: "Backend", relatedProjects: ["juno-handbag"] },
  { name: "ASP.NET Core", level: 85, category: "Backend", relatedProjects: ["jollibee-clone"] },
  { name: "C#", level: 82, category: "Backend", relatedProjects: ["jollibee-clone"] },
  { name: "Express.js", level: 78, category: "Backend", relatedProjects: ["juno-handbag"] },
  { name: "RESTful APIs", level: 85, category: "Backend", relatedProjects: ["jollibee-clone", "juno-handbag"] },
  
  // Database
  { name: "SQL Server", level: 82, category: "Database", relatedProjects: ["jollibee-clone"] },
  { name: "MySQL", level: 80, category: "Database", relatedProjects: ["juno-handbag"] },
  { name: "Firebase", level: 85, category: "Database", relatedProjects: ["sneakers-app"] },
  { name: "Entity Framework", level: 78, category: "Database", relatedProjects: ["jollibee-clone"] },
  
  // Tools & Others
  { name: "Git", level: 88, category: "Tools", relatedProjects: ["jollibee-clone", "sneakers-app", "juno-handbag"] },
  { name: "Postman", level: 85, category: "Tools", relatedProjects: ["jollibee-clone", "juno-handbag"] },
  { name: "VS Code", level: 90, category: "Tools", relatedProjects: [] },
  { name: "Visual Studio", level: 82, category: "Tools", relatedProjects: ["jollibee-clone"] },
  { name: "Dart", level: 80, category: "Backend", relatedProjects: ["sneakers-app"] },
];

// Education
export const education: Education[] = [
  {
    school: "HCMC University of Foreign Languages and Information Technology",
    degree: "Bachelor of Information Systems",
    duration: "2022 - Present",
    gpa: "3.33/4.0",
    location: "Ho Chi Minh City, Vietnam",
    highlights: [
      "Focus on Software Engineering and Web Development",
      "Led multiple team projects as Team Leader",
      "Strong foundation in Data Structures and Algorithms",
      "Hands-on experience with modern development frameworks",
    ],
  },
];
