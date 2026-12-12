import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Reveal>
        <div className="avatar">M</div>
        <h1>
          Hi, I&apos;m Maria,
          <br />
          <span className="dim">Junior Full Stack Developer.</span>
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="lead">
          I build full stack web apps with Next.js, Node.js and MongoDB. My recent work includes a wedding planning
          platform, a railway ticket booking app and a courier management system.
        </p>
      </Reveal>
      <Reveal delay={220}>
        <div className="actions">
          <a className="btn primary" href="#projects">
            See projects
          </a>
          <a className="btn" href={site.resume} download>
            Download CV
          </a>
        </div>
        <p className="status">
          <i />
          Open to junior full stack roles and internships
        </p>
      </Reveal>
    </section>
  );
}
