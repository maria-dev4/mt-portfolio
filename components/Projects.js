import { projects } from "@/lib/projects";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import TiltCard from "./TiltCard";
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
              <Magnetic className="btn primary" href={project.live} target="_blank" rel="noreferrer">
                Live Demo <ArrowIcon />
              </Magnetic>
              <Magnetic className="btn" href={project.code} target="_blank" rel="noreferrer">
                {project.server ? "Client Code" : "GitHub"}
              </Magnetic>
              {project.server && (
                <Magnetic className="btn" href={project.server} target="_blank" rel="noreferrer">
                  Server Code
                </Magnetic>
              )}
            </div>
          </div>
          <TiltCard className="project-visual">
            {project.image ? (
              <img src={project.image} alt={`${project.title} screenshot`} />
            ) : (
              <div className="visual-fallback">
                <span>{project.id}</span>
                <strong>{project.title}</strong>
              </div>
            )}
            <div className="visual-details">
              <p>Highlights</p>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </section>
  );
}
