import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={site.resume} target="_blank" rel="noreferrer">
          CV
        </a>
      </div>
      <p>
        {site.name} &mdash; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
