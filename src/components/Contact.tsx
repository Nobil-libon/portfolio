import { ArrowUpRight } from "lucide-react";
import { email, Socials } from "./Socials";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Let’s connect.</h2>
        <p className="closing">I’m looking for entry-level roles in AI, machine learning, Python development and data science. If you have an opening or a question about my projects, I’d love to hear from you.</p>
        <div className="email-row">
          <a href={`mailto:${email}`}>{email} <ArrowUpRight /></a>
          <CopyEmail email={email} />
        </div>
        <Socials />
      </div>
    </section>
  );
}
