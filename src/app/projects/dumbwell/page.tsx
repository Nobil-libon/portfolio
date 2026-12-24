import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Database, FileText, Smartphone } from "lucide-react";
import AssistantDemo from "./AssistantDemo";
import "./case-study.css";

const title = "DumbWell | Gym management and retrieval-augmented AI · Nobil S.";
const description = "How I built a Flutter gym management app with Supabase, PostgreSQL and a permission-aware AI assistant. Explore the document pipeline and see the assistant in use.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/dumbwell" },
  openGraph: {
    title, description, type: "article", url: "/projects/dumbwell",
    images: [{ url: "/projects/dumbwell.webp", width: 1920, height: 1290, alt: "DumbWell gym management platform" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/projects/dumbwell.webp"] },
};

const layers = [
  {
    Icon: Smartphone,
    name: "Flutter app",
    text: "Staff manage member records, subscriptions and QR attendance. They can ask a question from their current gym’s workspace.",
  },
  {
    Icon: Database,
    name: "Supabase & PostgreSQL",
    text: "PostgreSQL keeps operational records and document passages scoped to a gym. Row-level policies and role checks govern access.",
  },
  {
    Icon: FileText,
    name: "Retrieval & generation",
    text: "A Supabase Edge Function verifies the session, retrieves relevant passages and sends the context to Gemini. The app displays the answer with source links.",
  },
];

export default function DumbWellCaseStudy() {
  return (
    <>
      <header className="wrap case-bar">
        <Link className="text-link" href="/#project-dumbwell"><ArrowLeft size={17} /> Back to projects</Link>
        <Link className="brand" href="/">NOBIL S.</Link>
      </header>
      <main className="wrap study">
        <section className="case-hero">
          <div>
            <p className="eyebrow">Engineering case study</p>
            <h1>DumbWell</h1>
            <p className="case-lead">A gym management app that answers questions about gym policies.</p>
            <p className="case-problem">
              When a member asks about fees or cancellation rules, staff need the current
              policy for their gym. I built an assistant that lets them ask in plain
              language and open the exact passage behind an answer.
            </p>
            <p className="stack">
              {["Flutter", "Python", "Supabase", "PostgreSQL", "pgvector", "Gemini API"].map((tool) => <span key={tool}>{tool}</span>)}
            </p>
            <div className="project-actions">
              <a className="button primary" href="https://dumbwell.in" target="_blank" rel="noopener noreferrer">
                Visit DumbWell <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#architecture">System architecture</a>
            </div>
          </div>
          <AssistantDemo />
        </section>
        <section className="section" id="architecture">
          <h2>System architecture</h2>
          <div className="layers">
            {layers.map(({ Icon, name, text }) => (
              <div key={name}>
                <Icon size={24} strokeWidth={1.7} />
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="section case-notes">
          <h2>Engineering decisions</h2>
          <div>
            <h3>Finding the right passage</h3>
            <p>
              A question about freezing a membership might use different words from the policy.
              I split PDF and text documents into passages and stored Gemini embeddings in
              pgvector. The search combines cosine similarity with PostgreSQL full-text
              search, so exact plan names and related concepts can both surface.
            </p>
            <h3>Keeping one gym’s records separate from another’s</h3>
            <p>
              The server verifies the signed-in user’s role and gym membership before retrieval.
              Owners and admins manage documents, while authorized staff can ask questions.
              When a user switches gyms, the Flutter app clears the conversation and ignores
              pending replies from the previous workspace.
            </p>
            <h3>Making answers easy to check</h3>
            <p>
              Before returning an answer, the service checks each citation against the
              retrieved passages. Staff can open a source to read the excerpt.
              If the documents don’t provide enough evidence, the app flags that gap.
            </p>
          </div>
        </section>
      </main>
      <footer className="wrap case-bar">
        <Link className="text-link" href="/#projects"><ArrowLeft size={17} /> All projects</Link>
        <Link className="text-link" href="/#contact">Get in touch <ArrowUpRight size={17} /></Link>
      </footer>
    </>
  );
}
