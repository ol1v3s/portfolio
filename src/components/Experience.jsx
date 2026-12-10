const roles = [
  {
    company: "Metropolitan Utilities District",
    href: "https://www.mudomaha.com",
    role: "IT Intern, Applications Development",
    date: "2026 — Now",
    summary: "Internal, database-backed applications for a public utility serving about 200,000 customers in Omaha.",
    bullets: [
      "Built a server-side date-validation utility for customer-facing service forms, enforcing business-day, holiday, and earliest-date rules even when client-side JavaScript is bypassed.",
      "Implemented a database-backed internal admin feature across Java, JSP, JavaScript, and SQL, adding a DAO query and a REST endpoint that returns JSON, and replacing a legacy prompt workflow with a dropdown.",
      "Coordinated water-meter and impact-fee changes across three application repositories and the database, and fixed a frontend state bug that appeared after page refreshes.",
      "Improved ArcGIS/SAP outage workflows by preventing duplicate submissions, fixing conditional popup failures, and adding automatic map zoom.",    ],
    tech: ["Java", "JSP", "JavaScript", "SQL", "ArcGIS", "SAP"],
  },
  {
    company: "Raikes School Design Studio",
    role: "Software Developer, Workshop",
    date: "2026 — Now",
    summary: "A year-long, industry-sponsored client project. Our team is starting an AI agent, with a React frontend and TypeScript backend, to help business and sales professionals work more efficiently.",
    tech: ["React", "TypeScript"],
  },
  {
    company: "University of Nebraska–Lincoln",
    role: "Undergraduate Learning Assistant",
    date: "Spring 2026",
    summary: "Helped about 50 students in intro Python with debugging and problem solving during labs and office hours.",
    tech: ["Python"],
  },
  {
    company: "University of Nebraska–Lincoln",
    role: "Teaching Assistant, Data Structures & Algorithms",
    date: "Fall 2025",
    summary: "Held office hours for about 50 students on data structures, algorithms, debugging, and complexity analysis.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section" aria-label="Experience">
      <h2 className="section-label">Experience</h2>
      <ol className="entries">
        {roles.map((item) => (
          <li className="entry" key={item.role}>
            <p className="entry-date">{item.date}</p>
            <div>
              <h3 className="entry-title">
                {item.role} <span className="entry-at">·</span>{" "}
                {item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.company}</a> : <span>{item.company}</span>}
              </h3>
              <p className="entry-text">{item.summary}</p>
              {item.bullets && <ul className="entry-points">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              {item.tech && <ul className="tags" aria-label="Technologies used">{item.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
      <a className="more-link" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer">View full resume <span aria-hidden="true">↗</span></a>
    </section>
  );
}
