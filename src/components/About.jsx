const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function About() {
  return (
    <section id="about" className="section" aria-label="About me">
      <h2 className="section-label">About</h2>
      <div className="prose">
        <p>
          I’m a computer science senior at the <a href="https://www.unl.edu" {...ext}>University of Nebraska–Lincoln</a>,
          with a minor in music.
        </p>
        <p>
          Right now I’m an IT intern at the <a href="https://www.mudomaha.com" {...ext}>Metropolitan Utilities District</a> in
          Omaha, working on internal applications for a public utility that serves about
          200,000 customers. I’m also a software developer on a project through
          the Raikes School Design Studio, and I’ve been a teaching assistant for Data Structures &amp;
          Algorithms and a learning assistant for intro Python.
        </p>
        <p>
          On my own, I built <a href="#ordo">Ordo</a>, a personal-finance app with
          more than 1,000 automated tests, and a <a href="#templo-bautista">website for a local church</a> that’s
          in use today.
        </p>
        <p>
          I’m looking for full-time backend, full-stack, or product engineering roles
          starting after I graduate in May 2027, in Nebraska, Colorado, or remote.
        </p>
      </div>
    </section>
  );
}
