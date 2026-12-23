import { ArrowDown, ArrowUpRight } from "lucide-react";
import DumbWellShowcase from "./DumbWellShowcase";
import { Socials } from "./Socials";

export default function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="headline">
      <div className="intro">
        <p className="eyebrow">AI &amp; Data Science Student</p>
        <h1 id="headline">
          Building practical <br />solutions with <br />
          <span>Machine Learning</span> <br />and <span>AI.</span>
        </h1>
        <p className="summary">
          I&apos;m a final-year Artificial Intelligence and Data Science student interested in Machine Learning, NLP, and Generative AI. I enjoy building practical applications using Python and modern software technologies.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects" id="hero-explore-projects">
            Explore Projects <ArrowDown size={17} />
          </a>
          <a className="button" href="#contact" id="hero-contact">
            Get in Touch <ArrowUpRight size={17} />
          </a>
        </div>
        <Socials includeEmail />
      </div>
      <DumbWellShowcase />
    </section>
  );
}
