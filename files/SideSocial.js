import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon, MailIcon, FileIcon } from "./Icons";

export default function SideSocial() {
  return (
    <aside className="side-social" aria-label="Social links">
      <span className="line" />
      <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <GithubIcon />
      </a>
      <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedinIcon />
      </a>
      <a href={`mailto:${site.email}`} aria-label="Email">
        <MailIcon />
      </a>
      <a href={site.resume} target="_blank" rel="noreferrer" aria-label="Resume">
        <FileIcon />
      </a>
      <span className="line" />
    </aside>
  );
}
