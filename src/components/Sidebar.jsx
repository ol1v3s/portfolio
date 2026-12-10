import me from "../assets/me.webp";

const navItems = [
  { label: "About", section: "about" },
  { label: "Experience", section: "experience" },
  { label: "Projects", section: "projects" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/OL1V3S" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/oliver-triana/" },
  { label: "Email", href: "mailto:olivertriana7319@gmail.com" },
  { label: "Resume", href: `${import.meta.env.BASE_URL}resume.pdf` },
];

export default function Sidebar({ activeSection }) {
  return (
    <header className="sidebar">
      <div>
        <img className="sidebar-photo" src={me} alt="Oliver Triana" width="720" height="900" fetchPriority="high" decoding="async" />
        <h1 className="sidebar-name"><a href="#top">Oliver Triana</a></h1>
        <p className="sidebar-role">Software Engineer</p>
        <p className="sidebar-line">I build backend and full-stack software, and I’m graduating from UNL in May 2027.</p>

        <nav className="sidebar-nav" aria-label="Sections">
          <ul>
            {navItems.map((item) => (
              <li key={item.section}>
                <a href={`#${item.section}`} className={activeSection === item.section ? "active" : ""} aria-current={activeSection === item.section ? "location" : undefined}>
                  <span className="nav-line" aria-hidden="true"></span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="sidebar-socials" aria-label="Links">
        {socials.map((link) => (
          <li key={link.label}>
            <a href={link.href} target={link.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">{link.label}</a>
          </li>
        ))}
      </ul>
    </header>
  );
}
