import templo from "../assets/work-templo.webp";

function Thumb({ visual }) {
  if (visual === "templo") {
    return <img src={templo} alt="" width="1200" height="697" loading="lazy" decoding="async" />;
  }
  if (visual === "ordo") {
    return <span className="thumb-ordo">ordo</span>;
  }
  return (
    <span className="thumb-grocery">
      <span></span><span></span><span></span><span></span>
    </span>
  );
}

export default function ProjectCard({ project }) {
  const href = project.live || project.github;

  return (
    <li id={project.id} className="entry">
      <a className="entry-thumb" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <Thumb visual={project.visual} />
      </a>
      <div>
        <h3 className="entry-title">
          <a href={href} target="_blank" rel="noopener noreferrer">{project.title} <span aria-hidden="true">↗</span></a>
        </h3>
        <p className="entry-kind">{project.type}</p>
        <p className="entry-text">{project.description}</p>
        <ul className="entry-points">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        <ul className="tags" aria-label="Technologies used">{project.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {project.live && <p className="entry-links"><a href={project.github} target="_blank" rel="noopener noreferrer">Source on GitHub</a></p>}
      </div>
    </li>
  );
}
