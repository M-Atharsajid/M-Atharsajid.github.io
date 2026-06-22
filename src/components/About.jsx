import { profile } from "../data/profile";
import Reveal from "./Reveal";

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <span className="eyebrow">01 — About</span>
          <h2 className="section-title">A bit about me</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <p>{profile.about.p1}</p>
            <p>{profile.about.p2}</p>
            <p>{profile.about.p3}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="fact-list">
              {profile.about.facts.map((f) => (
                <div className="fact" key={f.t}>
                  <div className="t">{f.t}</div>
                  <div className="v">{f.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
