export type PublicationStatus = "published" | "draft" | "planned";

export type ContentLink = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type PublishableItem = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  status: PublicationStatus;
  order?: number;
  links?: ContentLink[];
  highlights?: string[];
};

export type ProfileContent = {
  name: string;
  displayName: string;
  brand: string;
  role: string;
  headline: string;
  summary: string;
  badges: string[];
  cv: {
    enabled: boolean;
    href?: string;
  };
};

export type ExperienceSearchPreviewContent = {
  label: string;
  message: string;
};

export type ExperienceEntry = PublishableItem & {
  company: string;
  role: string;
  location: string;
  period: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  skills: string[];
  status: PublicationStatus;
  order?: number;
};

export type CvFact = {
  id: string;
  title: string;
  detail?: string;
  meta?: string;
  status: PublicationStatus;
  order?: number;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  meta?: string;
  status: PublicationStatus;
  order?: number;
  url?: string;
};

export type ContactContent = {
  github: string;
  linkedin: string;
  email: string;
  brand: string;
  phone?: string;
  phoneLabel?: string;
};

export type Labels = {
  architectureNotes: string;
  badges: string;
  caseStudies: string;
  contact: string;
  currentFocus: string;
  downloadCv: string;
  experience: string;
  earlierExperience: string;
  github: string;
  labs: string;
  linkedin: string;
  projects: string;
  professionalSnapshot: string;
  skills: string;
  switchLanguage: string;
  printCv: string;
  education: string;
  languages: string;
  volunteer: string;
  certifications: string;
};

export type NavigationLabels = {
  snapshot: string;
  experience: string;
  skills: string;
  focus: string;
};

export type SiteDictionary = {
  labels: Labels;
  navigation: NavigationLabels;
  profile: ProfileContent;
  experienceSearch: ExperienceSearchPreviewContent;
  snapshot: PublishableItem[];
  experience: ExperienceEntry[];
  earlierExperience: ExperienceEntry[];
  skills: SkillGroup[];
  focus: PublishableItem[];
  projects: PublishableItem[];
  caseStudies: PublishableItem[];
  labs: PublishableItem[];
  architectureNotes: PublishableItem[];
  education: CvFact[];
  languages: CvFact[];
  volunteer: CvFact[];
  certifications: Certification[];
  contact: ContactContent;
};
