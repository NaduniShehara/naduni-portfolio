import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    category: "Backend Engineering",
    subtitle:
      "Structured server-side design, domain modeling, and reliable API architecture.",
    featured: true,
    items: [
      { name: "Java", descriptor: "Core strength" },
      { name: "Spring Boot", descriptor: "Core strength" },
      { name: "RESTful APIs" },
      { name: "Spring Data JPA" },
      { name: "Hibernate" },
      { name: "OOP" },
    ],
  },
  {
    id: "fullstack",
    category: "Full-Stack Development",
    subtitle:
      "Responsive user interfaces integrated cleanly with backend services.",
    items: [
      { name: "React" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "Frontend-backend integration" },
    ],
  },
  {
    id: "databases-tools",
    category: "Database & Development Tools",
    subtitle:
      "Relational data modeling, API verification, build tooling, and version control.",
    items: [
      { name: "MySQL" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Maven" },
      { name: "Swagger" },
      { name: "Postman" },
    ],
  },
  {
    id: "emerging",
    category: "Emerging Technologies",
    subtitle:
      "Continuous learning in AI systems, modern frameworks, and connected prototypes.",
    items: [
      { name: "Python", descriptor: "Currently learning" },
      { name: "Angular", descriptor: "Currently learning" },
      { name: "Artificial Intelligence" },
      { name: "Agentic AI" },
      { name: "IoT project experience" },
    ],
  },
];
