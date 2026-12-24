import { ArrowDown, Download } from "lucide-react";
import DumbWellShowcase from "./DumbWellShowcase";
import { Socials } from "./Socials";

export default function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="headline">
      <div className="intro">
        <p className="eyebrow">AI/ML &amp; Python Development</p>
        <h1 id="headline">
          I build AI-powered applications that solve <span>real-world problems.</span>
        </h1>
        <p className="summary">
          I’m a final-year Artificial Intelligence and Data Science student.
          I build Python applications with machine learning, generative AI and
          retrieval-augmented generation (RAG).
        </p>
        <div className="actions">
          <a className="button primary" href="#projects" id="hero-explore-projects">
            View Projects <ArrowDown size={17} />
          </a>
          <a className="button" href="/Nobil-S-Resume.pdf" download>
            Download Resume <Download size={17} />
          </a>
        </div>
        <Socials includeEmail />
      </div>
      <DumbWellShowcase />
    </section>
  );
}
