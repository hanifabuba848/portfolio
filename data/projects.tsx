export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Car Rental System",
    description:
      "A full-stack car rental management system with authentication and booking features.",
    technologies: ["Next.js", "Node.js", "MySQL"],
    image: "/projects/car-rental.jpg",
    githubUrl: "https://github.com/hanifabuba848/car-rental"
  },
  {
    id: 2,
    title: "POS Management System",
    description:
      "A point of sale system for managing products, sales, and transactions.",
    technologies: ["Node.js", "Express", "MySQL"],
    image: "/projects/pos-system.jpg",
    githubUrl: "https://github.com/hanifabuba848/pos-management-system"
  },

   {
    id: 3,
    title: "Coffee Restaurant Management",
    description: "An online ordering system for a coffee restaurant selling brewed coffee, fresh coffee products, croissants, and more, with a checkout page.",
    technologies: ["HTML", "Css/Tailwind", "Javascript"],
    image: "/projects/coffee-restaurant.jpg",
    githubUrl: "https://github.com/hanifabuba848/coffee-restaurant",
    demoUrl: "https://haven-coff.netlify.app"
  },

   {
    id: 4,
    title: "Hospital Management System",
    description: "A website for managing hospital operations.",
    technologies: ["HTML", "Css/Tailwind", "Javascript"],
    image: "/projects/hms.jpg",
    githubUrl: "https://github.com/hanifabuba848/hospital-management-system",
    demoUrl: "https://hanee-hms.netlify.app"
  },

  {
    id: 5,
    title: "Fitness Gym Website/FitLife",
    description: "A modern fitness gym website with workout plans and membership options.",
    technologies: ["HTML", "Css/Tailwind", "Javascript"],
    image: "/projects/fitlife.jpg",
    githubUrl: "https://github.com/hanifabuba848/fitlife-gym",
    demoUrl: "https://hanee-fitlifegym.netlify.app"
  },
  {
    id: 6,
    title: "Finance Budgeting App",
    description: "A comprehensive application for tracking expenses, managing budgets, and analyzing financial habits.",
    technologies: ["React", "Node.js", "MongoDB"],
    image: "/projects/finance-app.jpg",
    githubUrl: "https://github.com/hanifabuba848/finance-budgeting-app",
    demoUrl: "https://dashing-souffle-a17053.netlify.app"
  }
];

export default projects;
