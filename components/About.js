import { skills } from "@/lib/projects";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal>
        <p className="eyebrow">About</p>
        <h2>About me</h2>
      </Reveal>
      <Reveal className="about-grid">
        <div className="about-text">
          <p>
            I&apos;m a junior full stack developer from Bangladesh. I learned through Programming Hero&apos;s full stack
            course, and I learn best by building real things.
          </p>
          <p>
            Every project here is deployed, and the source is public on GitHub. I care about clean interfaces, secure
            authentication and APIs that behave the way the UI expects.
          </p>
        </div>
        <div className="skills">
          {skills.map((group) => (
            <div className="skill-row" key={group.label}>
              <p className="skill-label">{group.label}</p>
              <ul className="stack">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
