const projects = [
  {
    id: "ordo",
    visual: "ordo",
    title: "Ordo",
    type: "Personal-finance app, deployed",
    featured: true,
    description: "Ordo tracks expenses against monthly category budgets, spots recurring charges, follows paychecks, and shows where money went over time. It works in English and Spanish.",
    highlights: [
      "Statement import: PDFs are parsed in a separate worker process, the user reviews and corrects the results, duplicates are flagged, and only confirmed expenses are saved, each linked to its source.",
      "Accounts use ASP.NET Identity and JWTs, with rate limiting and account recovery over the Gmail API.",
      "More than 1,000 automated tests (xUnit and Vitest) run in GitHub Actions. The database uses PostgreSQL migrations, and the app is deployed with Docker on Vercel, Render, and Neon.",
      "I use Claude Code with approval tiers based on risk, separate agents for planning, writing, and reviewing code, and merges that only I can approve.",
    ],
    tech: ["React", "ASP.NET Core", "PostgreSQL", "xUnit", "Vitest", "Docker"],
    github: "https://github.com/OL1V3S/ordo",
    live: "https://oli-budget-planner.vercel.app",
  },
  {
    id: "templo-bautista",
    visual: "templo",
    title: "Templo Bautista",
    type: "Church website, in production",
    description: "A website for a local church. I designed and built it on my own, working with the church’s leaders on what it needed.",
    highlights: [
      "Responsive React pages built from reusable components.",
      "GitHub Actions builds and deploys every change to GitHub Pages.",
    ],
    tech: ["React", "Vite", "JavaScript", "GitHub Actions"],
    github: "https://github.com/OL1V3S/church_site",
    live: "https://templobautista.net",
  },
  {
    id: "grocery-store",
    visual: "grocery",
    title: "Online grocery store",
    type: "Team class project",
    description: "An e-commerce app built with a team. I owned the backend and database: products, customers, carts, and persistence.",
    highlights: [
      "Layered design with controllers, managers, engines, and data accessors.",
      "Dependency injection and xUnit tests throughout.",
    ],
    tech: ["C#", "ASP.NET Core", "Entity Framework Core", "React", "xUnit"],
    github: "https://github.com/OL1V3S/361_Project",
  },
];

export default projects;
