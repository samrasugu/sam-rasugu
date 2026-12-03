import React from "react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
        "Dart",
        "SQL",
        "Bash",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "REST APIs",
        "GraphQL",
        "FastAPI",
        "Flask",
        "Firebase",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "Sanity.io",
      ],
    },
    {
      title: "AI & LLM",
      skills: [
        "LLM API integration",
        "Structured outputs",
        "Prompt engineering",
        "RAG pipelines",
        "Agentic workflows",
        "Claude Code",
      ],
    },
    {
      title: "Infrastructure",
      skills: [
        "Docker",
        "Linux (Ubuntu)",
        "AWS (EC2, S3, Lambda, RDS)",
        "Azure",
        "Caddy",
        "Vercel",
        "Git",
      ],
    },
    {
      title: "Testing & Tools",
      skills: [
        "Jest",
        "Cypress",
        "Pytest",
        "Flutter Testing",
        "Figma",
        "Postman",
        "Pandoc",
      ],
    },
  ];

  return (
    <section className="my-12 pt-8 border-t border-line">
      <p className="eyebrow mb-2">No. 03</p>
      <h1 className="font-display text-4xl text-ink mb-8">Technical Skills</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="text-left">
            <p className="font-display italic text-lg text-accent mb-2">
              {category.title}
            </p>
            <p className="text-sub leading-relaxed">
              {category.skills.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
