const categories = [
  { title: "Programming", skills: ["Python", "SQL"] },
  { title: "Data Science", skills: ["NumPy", "Pandas", "Matplotlib"] },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn", "Regression", "Classification", "Random Forest",
      "Model Evaluation", "Cross-Validation", "PyTorch", "NLP", "Hugging Face Transformers",
    ],
  },
  {
    title: "Generative AI",
    skills: [
      "Large Language Models", "RAG", "Embeddings", "Vector Databases",
      "Semantic Search", "Gemini API", "Ollama",
    ],
  },
  {
    title: "Backend & Databases",
    skills: ["FastAPI", "PostgreSQL", "pgvector", "Supabase", "REST APIs", "SQLite"],
  },
  { title: "Tools", skills: ["Git", "GitHub", "Docker"] },
];

export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <h2>Technical Skills</h2>
      <dl>
        {categories.map(({ title, skills }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{skills.map((skill) => <span key={skill}>{skill}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
