import { site } from "@/lib/site";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s work together</h2>
        <p className="contact-text">
          I&apos;m looking for a junior full stack developer role or internship where I can help build real products and
          learn from a team. If you have an opening, or just want to say hello, my inbox is always open.
        </p>
        <Magnetic className="btn primary" href={`mailto:${site.email}`}>
          {site.email}
        </Magnetic>
      </Reveal>
    </section>
  );
}
