import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import AndroidTvDownloads from "@/components/AndroidTvDownloads";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
        <AndroidTvDownloads />
      </main>
      <Footer />
    </>
  );
}
