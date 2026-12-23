interface SkillCategory {
  title: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Data Analysis",
    skills: ["Python", "SQL", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Supervised Learning",
      "Classification",
      "Regression",
      "KNN",
      "Random Forest",
      "SVM",
      "Cross-Validation",
      "Regularization",
      "Feature Scaling",
      "Categorical Encoding",
    ],
  },
  {
    title: "Deep Learning & NLP",
    skills: [
      "PyTorch",
      "Hugging Face Transformers",
      "NLP",
      "Tokenization",
      "Text Preprocessing",
      "Fine-Tuning",
    ],
  },
  {
    title: "Generative AI",
    skills: [
      "RAG",
      "LLMs",
      "Gemini API",
      "Vector Embeddings",
      "Semantic Search",
      "pgvector",
      "Prompt Engineering",
      "Ollama",
    ],
  },
  {
    title: "Backend & Tools",
    skills: [
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Supabase",
      "Git",
      "GitHub",
      "Docker",
    ],
  },
];

export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <h2>Technical Skills</h2>
      <dl>
        {SKILL_CATEGORIES.map(({ title, skills }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{skills.map((skill) => <span key={skill}>{skill}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
