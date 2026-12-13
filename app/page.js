import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Spotlight from "@/components/Spotlight";
import SideSocial from "@/components/SideSocial";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Intro />
      <Spotlight />
      <Nav />
      <SideSocial />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
