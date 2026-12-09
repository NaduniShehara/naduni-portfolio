export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface CvConfig {
  /** Flip to true after placing Naduni-Jayathilake-CV.pdf in public/documents/ */
  isAvailable: boolean;
  filePath: string;
  fileName: string;
  label: string;
  viewLabel: string;
}

export interface ProfileData {
  monogram: string;
  displayName: string;
  title: string;
  supportingIdentity: string;
  academicIdentity: string;
  university: string;
  academicPeriod: string;
  location: string;
  heroLabel: string;
  heroDescription: string;
  heroHighlights: string[];
  portraitPath: string;
  portraitAlt: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  social: SocialLinks;
  cv: CvConfig;
  contactHeading: string;
  contactSubheading: string;
}

export interface SkillEntry {
  name: string;
  /** Set to false to hide a skill while keeping it in the master data source */
  enabled?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle?: string;
  items: SkillEntry[];
}

export interface RepositoryLink {
  label: string;
  url: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  order: string;
  name: string;
  title: string;
  type: string;
  isGroupProject: boolean;
  status?: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  techStack: string[];
  keyFeatures: string[];
  technicalHighlights?: string[];
  challengesAndLessons: string[];
  posterImage: string;
  posterAlt: string;
  posterFocus?: "top" | "center";
  demoVideo?: string;
  demoLink?: string;
  repositories?: RepositoryLink[];
  gallery?: GalleryItem[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  level: string;
  period: string;
  location: string;
  focusAreas: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialType: string;
  certificateId?: string;
  verificationUrl?: string;
  previewImage: string;
  documentPath: string;
  isPdf: boolean;
  isFeatured?: boolean;
}

export interface LeadershipRecognition {
  title: string;
  issuer: string;
  date: string;
  documentPath: string;
  previewImage: string;
  note?: string;
}

export interface LeadershipData {
  sectionTitle: string;
  currentRole: {
    role: string;
    organization: string;
    branch: string;
    status: string;
  };
  previousRoles: string[];
  recognition: LeadershipRecognition;
}

export interface ResearchLayer {
  step: string;
  title: string;
  detail: string;
}

export interface ResearchData {
  sectionTitle: string;
  title: string;
  status: string;
  paragraphs: string[];
  technologies: string[];
  conceptualLayers: ResearchLayer[];
}
