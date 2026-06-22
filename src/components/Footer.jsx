import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        Designed &amp; built by{" "}
        <span className="grad-text">{profile.name}</span> · © {2025}
      </div>
    </footer>
  );
}

export default Footer;
