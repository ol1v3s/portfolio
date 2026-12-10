export default function Contact() {
  return (
    <section id="contact" className="section closing" aria-label="Contact">
      <h2 className="section-label">Contact</h2>
      <div className="prose">
        <p>
          The best way to reach me is by email at{" "}
          <a href="mailto:olivertriana7319@gmail.com">olivertriana7319@gmail.com</a>.
          I’m happy to talk about roles, projects, or anything on this page.
        </p>
      </div>
      <p className="colophon">
        Built with React and Vite, deployed with GitHub Pages. © {new Date().getFullYear()} Oliver Triana.
      </p>
    </section>
  );
}
