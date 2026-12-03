import React from "react";

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  description: string;
  keyHighlights?: string[];
  technologies?: string[];
  active?: boolean;
}

const ExperienceSection: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 0,
      title: "Technical Lead",
      company: "Harmony Family Care",
      period: "Jul 2026 - Present",
      location: "Remote",
      description:
        "Leading the build of an AI-native care platform for a home care agency in Washington State. Caregivers document visits, tasks, medications and vitals on their phones, and the office manages schedules, care plans and concerns from one shared record.",
      keyHighlights: [
        "Own the architecture, technical direction and delivery of the platform, and deploy and run it on Azure.",
        "Designed a phone-first caregiver app covering the full visit flow, from today's visits to end of shift.",
        "Built the FastAPI and PostgreSQL backend with JWT auth, role-scoped access for caregivers, facilities and agency staff, and audit logging of every read and write to protected health data.",
        "Implemented caregiver payments, linking completed visits to how caregivers get paid.",
        "Set up typed, tested delivery: strict type checking, automated tests, database migrations, Docker and CI on every push.",
      ],
      technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Azure"],
    },
    {
      id: 1,
      title: "Full-Stack / Lead Software Engineer",
      company: "Nurture Connect",
      companyUrl: "https://nurtureconnect.health/",
      period: "Jul 2025 - Jul 2026",
      location: "Remote (Contract)",
      description:
        "Led software engineering for healthcare products, owning architecture, delivery, and technical direction across React Native, Flask, and Azure. Drove products from concept through deployment while balancing hands-on development with technical leadership.",
      keyHighlights: [
        "Owned technical direction, system design, standards and delivery through to production.",
        "Worked closely with product and business stakeholders to translate healthcare and home-care requirements into scalable technical solutions.",
        "Mentored engineers, provided technical guidance, and drove code quality through reviews, documentation, and engineering standards.",
        "Designed backend services and APIs supporting secure data exchange between mobile applications and cloud infrastructure.",
      ],
      technologies: ["React Native", "Flask", "Azure", "React.js", "Expo"],
    },
    {
      id: 2,
      title: "Software Engineer",
      company: "C4DLab — University of Nairobi",
      companyUrl: "http://c4dlab.uonbi.ac.ke/",
      period: "Dec 2023 - Aug 2025",
      location: "Nairobi, Kenya",
      description:
        "Built and ran the websites for the C4D, Afretec and GCA programs at the University of Nairobi's R&D lab, and supported the lab's events for startups and accelerators.",
      keyHighlights: [
        "Implemented and managed websites for the C4D, Afretec and GCA programs at the lab.",
        "Handled deployment, hosting and ongoing improvements to keep the sites secure, current and reliable.",
        "Led the design of the platforms, branding materials and social media content in line with each program's goals.",
        "Coordinated makeathons, hackathons and events hosted for startups and accelerators at the lab.",
      ],
    },
    {
      id: 3,
      title: "Senior Software Engineer",
      company: "MONOS",
      companyUrl: "https://monos.ai",
      period: "Apr 2024 - Jun 2025",
      location: "Remote (UK)",
      description:
        "Led frontend development for EHEA ECO, built the core education modules for the MONOS App, and delivered MONOS Mankind end to end.",
      keyHighlights: [
        "Led frontend development for EHEA ECO using Next.js, Sanity, Tailwind CSS, and Framer Motion. UX metrics improved by 25%.",
        "Built the core self-guided education modules for the MONOS App on iOS and Android, now serving over 5,000 monthly premium users.",
        "Delivered MONOS Mankind end to end: a digital campaign platform supporting humanitarian initiatives across multiple countries.",
      ],
      technologies: [
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "Sanity.io",
      ],
    },
    {
      id: 4,
      title: "Software Engineer",
      company: "Savannah Informatics",
      companyUrl: "https://www.savannahinformatics.com/",
      period: "Jun 2023 - May 2024",
      location: "Nairobi, Kenya",
      description:
        "Built and maintained features for two live health apps, UoNAfyaApp360 and Be.Well, with a focus on data confidentiality, access control, and audit trails.",
      keyHighlights: [
        "Created sghi_core, a shared Flutter component library used across the company's mobile products, with API docs and engineer onboarding.",
        "Integrated GraphQL, Firebase real-time data, and token-based authentication across health platforms.",
      ],
      technologies: ["Flutter", "Dart", "GraphQL", "Firebase"],
    },
    {
      id: 5,
      title: "Software Engineer (Part-time)",
      company: "USAID HealthIT",
      companyUrl: "https://github.com/uonafya",
      period: "Aug 2023 - Apr 2024",
      location: "Remote",
      description:
        "Contributed to CPIMS, an open-source child protection platform designed for real-time national data reporting and government data residency compliance.",
    },
    {
      id: 6,
      title: "Software Engineer",
      company: "RedBrumbies",
      companyUrl: "https://reds.co.ke",
      period: "May 2021 - Jul 2023",
      location: "Nairobi, Kenya",
      description:
        "Built Vitu Kwa Ground and Agrofi, civic tech and agricultural access platforms with web, mobile, analytics, and USSD components for East African users.",
      keyHighlights: [
        "Worked directly with non-technical stakeholders to scope features, and produced documentation and handoff materials from scratch.",
      ],
      technologies: ["Node.js", "Python", "Flask", "Flutter", "MongoDB"],
    },
  ];

  return (
    <section className="pt-12">
      <p className="eyebrow mb-2">No. 02</p>
      <h1 className="font-display text-4xl text-ink mb-10">Experience</h1>

      <div className="flex flex-col">
        {experiences.map((exp, i) => (
          <div
            key={exp.id}
            className={`grid grid-cols-[2.75rem_1fr] gap-4 py-8 animate-fadeIn ${
              i > 0 ? "border-t border-line" : ""
            }`}
            style={{ animationDelay: `${exp.id * 100}ms` }}
          >
            <p className="eyebrow pt-1">
              {String(exp.id + 1).padStart(2, "0")}
            </p>
            <div className="min-w-0">
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <h3 className="font-display text-xl text-ink">
                  {exp.title}{" "}
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      className="text-accent italic hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${exp.company} website`}
                    >
                      — {exp.company}
                    </a>
                  ) : (
                    <span className="text-accent italic">— {exp.company}</span>
                  )}
                </h3>
                <p className="text-sub text-sm italic">
                  {exp.period} · {exp.location}
                </p>
              </div>
              <p className="text-sub leading-relaxed mt-3">{exp.description}</p>
              {exp.keyHighlights && exp.keyHighlights.length > 0 && (
                <ul className="mt-3 text-sub leading-relaxed space-y-2">
                  {exp.keyHighlights.map((highlight, index) => (
                    <li className="pl-4 border-l border-line" key={index}>
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
              {(exp.technologies?.length ?? 0) > 0 && (
                <p className="text-sub italic text-sm mt-3">
                  Stack — {exp.technologies!.join(", ")}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
