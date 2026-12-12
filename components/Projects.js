import { projects } from "@/lib/projects";
import Reveal from "./Reveal";
import { ArrowIcon } from "./Icons";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h2>Featured projects</h2>
      </Reveal>

      {projects.map((project) => (
        <Reveal key={project.id} className="project">
          <div className="project-info">
            <p className="project-index">
              {project.id} / {project.title}
            </p>
            <p className="stack-label">The problem</p>
            <p className="project-summary">{project.problem}</p>
            <p className="stack-label">What I built</p>
            <p className="project-summary">{project.summary}</p>
            <p className="stack-label">Tech stack</p>
            <ul className="stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="actions">
              <a
                className="btn primary"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo <ArrowIcon />
              </a>
              <a
                className="btn"
                href={project.code}
                target="_blank"
                rel="noreferrer"
              >
                {project.server ? "Client Code" : "GitHub"}
              </a>
              {project.server && (
                <a
                  className="btn"
                  href={project.server}
                  target="_blank"
                  rel="noreferrer"
                >
                  Server Code
                </a>
              )}
            </div>
          </div>
          <div className="project-visual">
            {project.image ? (
              <img src={project.image} alt={`${project.title} screenshot`} />
            ) : (
              <div className="visual-fallback">
                <span>{project.id}</span>
                <strong>{project.title}</strong>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
