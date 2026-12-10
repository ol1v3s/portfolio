import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

const order = ["ordo", "templo-bautista", "grocery-store"];

export default function Projects() {
  const sorted = order.map((id) => projects.find((project) => project.id === id)).filter(Boolean);

  return (
    <section id="projects" className="section" aria-label="Projects">
      <h2 className="section-label">Projects</h2>
      <ol className="entries">
        {sorted.map((project) => <ProjectCard project={project} key={project.id} />)}
      </ol>
      <a className="more-link" href="https://github.com/OL1V3S" target="_blank" rel="noopener noreferrer">More on GitHub <span aria-hidden="true">↗</span></a>
    </section>
  );
}
