import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { github, GitHubIcon } from "./Socials";
import { EventStream } from "./ProjectDiagrams";

const projects = [
  {
    id: "dumbwell",
    category: "Generative AI & Full Stack",
    title: "DumbWell",
    subtitle: "Gym Management Platform with RAG Assistant",
    description: "I built a Flutter app for gym teams to manage memberships, subscriptions and attendance. Its AI assistant answers staff questions using the gym’s own documents.",
    highlights: [
      "Split uploaded PDFs and text into passages and generated Gemini embeddings.",
      "Combined pgvector similarity search with keyword matching to find and cite relevant passages.",
      "Isolated each gym’s data with role checks and PostgreSQL row-level security.",
    ],
    stack: ["Flutter", "Python", "Supabase", "PostgreSQL", "Gemini API", "Gemini Embeddings", "pgvector"],
    url: "https://dumbwell.in",
    link: "Visit DumbWell",
    screenshot: "DumbWell homepage showing the gym platform and AI assistant",
  },
  {
    id: "anomaly",
    category: "Python & Applied AI · Team project",
    title: "Streaming Event Anomaly Detector",
    description: "Our team built a Python monitor that detects unusual changes in a simulated stream of orders and explains each incident in plain language.",
    highlights: [
      "A queue feeds the Python consumer. FastAPI serves live readings to a React dashboard.",
      "The detector compares orders per minute with a rolling window of 30 readings and flags deviations beyond three standard deviations.",
      "Llama 3.1 runs locally through Ollama to explain flagged events. SQLite stores incident records.",
    ],
    stack: ["Python", "NumPy", "FastAPI", "React", "SQLite", "Ollama", "Llama 3.1"],
    url: "https://github.com/Nobil-libon/streaming_event_anomaly_detector",
    link: "GitHub repository",
    diagram: <EventStream />,
  },
  {
    id: "sastha",
    category: "Full-stack development",
    title: "Sastha Food Products",
    subtitle: "E-commerce Platform",
    description: "I built a full-stack storefront for traditional foods, connecting the product catalog, customer accounts, checkout and order management.",
    highlights: [
      "Integrated Google sign-in with customer records in Supabase.",
      "Built Next.js server actions for product and order management backed by PostgreSQL.",
      "Connected Razorpay checkout to server-side payment verification and order updates.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Razorpay"],
    url: "https://sasthafoodproducts.in",
    link: "Visit Sastha Food Products",
    screenshot: "Shastha Food Products storefront with health mixes, millets and traditional foods",
  },
];

function Project({ project, index }: { project: typeof projects[number]; index: number }) {
  return (
    <article id={`project-${project.id}`} className={project.id === "dumbwell" ? "project feature" : "project"}>
      {project.screenshot ? (
        <a className="preview" href={project.url} target="_blank" rel="noopener noreferrer"
          aria-label={project.link}>
          <Image width={1920} height={1290} src={`/projects/${project.id}.webp`}
            alt={project.screenshot} sizes="(max-width: 840px) 85vw, (max-width: 1400px) 44vw, 560px" />
        </a>
      ) : (
        <div className="preview">{project.diagram}</div>
      )}
      <div className="project-details">
        <p className="category"><span>0{index + 1}</span> {project.category}</p>
        <h3>{project.title}{project.subtitle && <span><span className="sr-only"> — </span>{project.subtitle}</span>}</h3>
        <p>{project.description}</p>
        <ul>
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <p className="stack">{project.stack.map((name) => <span key={name}>{name}</span>)}</p>
        <div className="project-actions">
          {project.id === "dumbwell" && (
            <Link className="button primary" href="/projects/dumbwell">
              Read case study <ArrowRight size={16} />
            </Link>
          )}
          <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
            {!project.screenshot && <GitHubIcon />}{project.link} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap section">
      <div className="section-title">
        <h2>Featured Projects <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
        <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
          View GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Project project={project} index={index} key={project.id} />
        ))}
      </div>
    </section>
  );
}
