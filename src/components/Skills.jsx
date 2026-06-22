import { profile } from "../data/profile";
import Reveal from "./Reveal";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <span className="eyebrow">02 — Skills</span>
          <h2 className="section-title">Tools I work with</h2>
          <p className="section-lead">
            A snapshot of the technologies I use to bring interfaces to life.
          </p>
        </Reveal>
        <div className="skills-grid">
          {profile.skills.map((s, idx) => (
            <Reveal
              key={s.title}
              className="card skill-card"
              delay={idx * 80}
            >
              <div className="ico">{s.ico}</div>
              <h3>{s.title}</h3>
              <div className="tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
