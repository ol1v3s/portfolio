const projects = [
  {
    title: "Ordo",
    type: "Deployed full-stack personal-finance platform",
    featured: true,
    description: "A full-stack personal-finance platform for expense tracking, monthly category budgets, statement import and confirmation, and historical spending insights.",
    highlights: [
      "Turns financial records into reviewable transactions with corrections and duplicate detection, then persists confirmed expenses with source provenance",
      "ASP.NET Identity and JWT authentication with Gmail API account recovery and rate limiting",
      "PostgreSQL migrations, automated testing, and CI with GitHub Actions",
      "Deployed using Docker, Vercel, Render, and Neon",
    ],
    tech: ["React", "ASP.NET Core", "PostgreSQL", "xUnit", "Docker"],
    github: "https://github.com/OL1V3S/ordo",
    live: "https://oli-budget-planner.vercel.app",
  },
  {
    title: "Templo Bautista Website",
    type: "Production client website",
    description: "A responsive React website built for a local church while working directly with stakeholders.",
    highlights: [
      "Responsive, production-ready React interface",
      "Automated build and deployment with GitHub Actions",
    ],
    tech: ["React", "Vite", "JavaScript", "GitHub Actions"],
    github: "https://github.com/OL1V3S/church_site",
    live: "https://templobautista.net",
  },
  {
    title: "Online Grocery Store",
    type: "Team-built e-commerce system",
    description: "An e-commerce application where I owned backend and database work for product, customer, cart, and persistence functionality.",
    highlights: [
      "Layered controllers, managers, engines, and data accessors",
      "Dependency injection, xUnit testing, and SOLID design principles",
    ],
    tech: ["C#", "ASP.NET Core", "Entity Framework Core", "React", "xUnit"],
    github: "https://github.com/OL1V3S/361_Project",
  },
];

export default projects;
