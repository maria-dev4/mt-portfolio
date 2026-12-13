import { site } from "@/lib/site";
import Parallax from "./Parallax";
import Magnetic from "./Magnetic";
import RotatingTitle from "./RotatingTitle";

const greeting = ["Hi,", "I'm", "Maria,"];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Parallax speed={0.3} className="orb-wrap">
        <div className="orb" />
      </Parallax>

      <Parallax speed={0.14}>
        <div className="avatar rise" style={{ "--d": "0s" }}>
          M
        </div>
        <h1>
          {greeting.map((word, i) => (
            <span key={word} className="word rise" style={{ "--d": `${0.1 + i * 0.12}s` }}>
              {word}
            </span>
          ))}
          <br />
          <RotatingTitle />
        </h1>
      </Parallax>

      <Parallax speed={0.07}>
        <p className="lead rise" style={{ "--d": "0.6s" }}>
          I build full stack web apps with Next.js, Node.js and MongoDB. My recent work includes a wedding planning
          platform, a railway ticket booking app and a courier management system.
        </p>
        <div className="actions rise" style={{ "--d": "0.75s" }}>
          <Magnetic className="btn primary" href="#projects">
            See projects
          </Magnetic>
          <Magnetic className="btn" href={site.resume} download>
            Download CV
          </Magnetic>
        </div>
        <p className="status rise" style={{ "--d": "0.9s" }}>
          <i />
          Open to junior full stack roles and internships
        </p>
      </Parallax>
    </section>
  );
}
