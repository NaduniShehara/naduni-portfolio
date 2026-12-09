import type { SkillEntry, SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages-web",
    category: "Languages & Web Technologies",
    items: [
      { name: "Java", enabled: true },
      { name: "JavaScript", enabled: true },
      { name: "TypeScript", enabled: true },
      { name: "Python", enabled: true },
      { name: "PHP", enabled: true },
      { name: "SQL", enabled: true },
      { name: "HTML", enabled: true },
      { name: "CSS", enabled: true },
    ],
  },
  {
    id: "frameworks-libraries",
    category: "Frameworks & Libraries",
    items: [
      { name: "Spring Boot", enabled: true },
      { name: "Spring Security", enabled: true },
      { name: "Spring Data JPA", enabled: true },
      { name: "Hibernate", enabled: true },
      { name: "Node.js", enabled: true },
      { name: "Next.js", enabled: true },
      { name: "React.js", enabled: true },
      { name: "Angular", enabled: true },
      { name: "NestJS", enabled: true },
      { name: "React Native", enabled: true },
      { name: "Tailwind CSS", enabled: true },
    ],
  },
  {
    id: "databases-tools",
    category: "Databases & Development Tools",
    items: [
      { name: "MySQL", enabled: true },
      { name: "PostgreSQL", enabled: true },
      { name: "Git", enabled: true },
      { name: "GitHub", enabled: true },
      { name: "Docker", enabled: true },
      { name: "Maven", enabled: true },
      { name: "Postman", enabled: true },
      { name: "Swagger", enabled: true },
    ],
  },
  {
    id: "engineering-practices",
    category: "Software Engineering Practices",
    items: [
      { name: "OOP", enabled: true },
      { name: "Design Patterns", enabled: true },
      { name: "RESTful APIs", enabled: true },
      { name: "Microservices", enabled: true },
      { name: "Authentication & Authorization", enabled: true },
      { name: "JWT Authentication", enabled: true },
      { name: "Unit & Integration Testing", enabled: true },
      { name: "Agile Development", enabled: true },
      { name: "Frontend–Backend Integration", enabled: true },
    ],
  },
];

export const emergingTechnologies: SkillGroup = {
  id: "emerging-technologies",
  category: "Emerging Technologies",
  items: [
    { name: "Artificial Intelligence (AI)", enabled: true },
    { name: "Machine Learning (ML)", enabled: true },
    { name: "Large Language Models (LLMs)", enabled: true },
    { name: "Agentic AI", enabled: true },
    { name: "Multi-Agent Systems", enabled: true },
    { name: "Internet of Things (IoT)", enabled: true },
  ],
};

export const professionalSkills: SkillEntry[] = [
  { name: "Problem Solving", enabled: true },
  { name: "Teamwork", enabled: true },
  { name: "Communication", enabled: true },
  { name: "Leadership", enabled: true },
  { name: "Critical Thinking", enabled: true },
  { name: "Adaptability", enabled: true },
  { name: "Time Management", enabled: true },
  { name: "Continuous Learning", enabled: true },
];
