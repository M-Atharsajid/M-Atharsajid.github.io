import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Icon from "./Icon";

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <span className="eyebrow">03 — Projects</span>
          <h2 className="section-title">Things I’ve built</h2>
          <p className="section-lead">
            A selection of projects that show how I think and what I can do.
          </p>
        </Reveal>
        <div className="projects-grid">
          {profile.projects.map((p, idx) => (
            <Reveal key={p.title} className="card project" delay={idx * 80}>
              <div className="pico">{p.ico}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <div className="links">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Live Demo {Icon.external}
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer">
                    Code {Icon.code}
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
