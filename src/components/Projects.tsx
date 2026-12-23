import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { github, GitHubIcon } from "./Socials";
import { EventStream } from "./ProjectDiagrams";

const projects = [
  {
    id: "dumbwell",
    category: "Generative AI & Platform",
    title: "DumbWell",
    subtitle: "Gym Management Platform with RAG Assistant",
    description: "Developed a gym management platform and integrated a RAG-based AI assistant for document-based information retrieval.",
    highlights: [
      "Extracted PDF and text content, split it into semantic chunks and generated embeddings with the Gemini API.",
      "Used PostgreSQL with pgvector to retrieve relevant passages.",
      "Implemented role-based access and tenant-level data isolation.",
    ],
    stack: ["Flutter", "Python", "Supabase", "PostgreSQL", "Gemini API", "Gemini Embeddings", "pgvector"],
    url: "https://dumbwell.in",
    link: "Visit DumbWell",
    screenshot: "DumbWell homepage showing the gym platform and AI assistant",
  },
  {
    id: "anomaly",
    category: "Applied AI & Event Analysis",
    title: "Streaming Event Anomaly Detector",
    description: "Developed an application to analyze event data and identify unusual patterns using anomaly detection techniques.",
    highlights: [
      "Built FastAPI endpoints for asynchronous event ingestion.",
      "Flagged outliers using a sliding window threshold.",
      "Generated incident summaries locally with Ollama and Llama 3.1.",
    ],
    stack: ["Python", "FastAPI", "React", "SQLite", "Ollama", "Llama 3.1"],
    url: "https://github.com/Nobil-libon/streaming_event_anomaly_detector",
    link: "GitHub repository",
    diagram: <EventStream />,
  },
  {
    id: "sastha",
    category: "Full-stack development",
    title: "Sastha Food Products",
    subtitle: "E-commerce Platform",
    description: "Built a full-stack e-commerce platform with product management, customer workflows, order processing, and payment integration.",
    highlights: [
      "Built product management tools for the catalog.",
      "Connected customer workflows to order processing.",
      "Integrated Razorpay for payments.",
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
        <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
          {!project.screenshot && <GitHubIcon />}{project.link} <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap section">
      <div className="section-title">
        <h2>Selected Projects <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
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
