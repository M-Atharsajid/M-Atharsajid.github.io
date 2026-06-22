import { profile } from "../data/profile";
import Reveal from "./Reveal";

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal>
          <span className="eyebrow">04 — Journey</span>
          <h2 className="section-title">My experience</h2>
        </Reveal>
        <div className="timeline">
          {profile.experience.map((e, idx) => (
            <Reveal
              key={e.when + e.role}
              className="tl-item"
              delay={idx * 80}
            >
              <div className="when">{e.when}</div>
              <h3>{e.role}</h3>
              <div className="org">{e.org}</div>
              <p>{e.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
