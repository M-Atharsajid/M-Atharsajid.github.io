import { profile } from "../data/profile";
import useTypewriter from "../hooks/useTypewriter";
import Reveal from "./Reveal";

function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <header className="section hero" id="top">
      <div className="container hero-grid">
        <div>
          {profile.available && (
            <Reveal className="hero-badge" tag="span">
              <span className="pulse" />
              Available for work
            </Reveal>
          )}
          <Reveal>
            <h1>
              Hi, I’m <span className="grad-text">{profile.name}</span>.
              <br />I craft <span className="grad-text">web experiences</span>
              .
            </h1>
          </Reveal>
          <Reveal className="role" delay={80}>
            {role}
            <span className="cursor" />
          </Reveal>
          <Reveal delay={140}>
            <p className="intro">{profile.intro}</p>
          </Reveal>
          <Reveal className="hero-actions" delay={200}>
            <a className="btn btn-primary" href="#projects">
              View My Work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in Touch
            </a>
          </Reveal>
          <Reveal className="stats" delay={260}>
            {profile.stats.map((s) => (
              <div className="stat" key={s.lbl}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Code window visual */}
        <Reveal delay={120}>
          <div className="code-window">
            <div className="code-bar">
              <i className="f1" />
              <i className="f2" />
              <i className="f3" />
              <span>developer.js</span>
            </div>
            <div className="code-body">
              <span className="c">
                {"// always learning, always building"}
              </span>
              {"\n"}
              <span className="k">const</span>{" "}
              <span className="p">developer</span> = {"{"}
              {"\n  "}name: <span className="s">'{profile.name}'</span>,
              {"\n  "}role: <span className="s">'Frontend Developer'</span>,
              {"\n  "}stack: [<span className="s">'React'</span>,{" "}
              <span className="s">'Next.js'</span>,{" "}
              <span className="s">'TS'</span>],
              {"\n  "}
              <span className="f">focused</span>:{" "}
              <span className="k">true</span>,{"\n  "}
              <span className="f">coffee</span>:{" "}
              <span className="k">Infinity</span>,{"\n"}
              {"}"}
            </div>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

export default Hero;
