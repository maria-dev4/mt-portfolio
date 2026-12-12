import { site } from "@/lib/site";

export default function Nav() {
  return (
    <header className="nav-wrap">
      <nav className="nav">
        <a href="#top" className="logo">
          maria<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href={site.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
