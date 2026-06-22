import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Icon from "./Icon";

function Contact() {
  // wa.me needs digits only (no "+", spaces or dashes)
  const waDigits = profile.whatsapp.replace(/\D/g, "");
  const waLink = `https://wa.me/${waDigits}`;

  // Opens Gmail's compose window pre-filled with your address (works without
  // a desktop mail app configured). Falls back gracefully in any browser.
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email,
  )}&su=${encodeURIComponent("Hello Athar — let’s connect")}`;

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="card contact-card">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            05 — Contact
          </span>
          <h2>Let’s build something together</h2>
          <p>
            I’m currently open to new opportunities and freelance projects. Have
            an idea or a role in mind? Reach out — I usually reply fast.
          </p>

          {/* Real, clickable contact details */}
          <div className="contact-details">
            <a className="contact-row" target="_blank" rel="noreferrer">
              <span className="cr-ico">{Icon.mail}</span>
              <span className="cr-text">
                <span className="cr-label">Email</span>
                <span className="cr-value">{profile.email}</span>
              </span>
            </a>
            <a className="contact-row" target="_blank" rel="noreferrer">
              <span className="cr-ico">{Icon.whatsapp}</span>
              <span className="cr-text">
                <span className="cr-label">WhatsApp</span>
                <span className="cr-value">{profile.whatsapp}</span>
              </span>
            </a>
          </div>

          <div className="contact-actions">
            <a
              className="btn btn-primary"
              href={gmailLink}
              target="_blank"
              rel="noreferrer"
            >
              {Icon.mail} Send an Email
            </a>
            <a
              className="btn btn-ghost"
              href={waLink}
              target="_blank"
              rel="noreferrer"
            >
              {Icon.whatsapp} Chat on WhatsApp
            </a>
          </div>

          <div className="socials">
            {profile.socials.linkedin && (
              <a
                className="social-link"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                {Icon.linkedin}
              </a>
            )}
            {profile.socials.github && (
              <a
                className="social-link"
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                {Icon.github}
              </a>
            )}
            {profile.socials.twitter && (
              <a
                className="social-link"
                href={profile.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter / X"
              >
                {Icon.twitter}
              </a>
            )}
            <a
              className="social-link"
              href={waLink}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              {Icon.whatsapp}
            </a>
            <a
              className="social-link"
              href={gmailLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              {Icon.mail}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
