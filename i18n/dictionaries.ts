import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import type { Locale } from "@/i18n/config";
import type {
  CvFact,
  Certification,
  ExperienceSearchPreviewContent,
  ExperienceEntry,
  Labels,
  NavigationLabels,
  ProfileContent,
  PublishableItem,
  PublicationStatus,
  SiteDictionary,
  SkillGroup,
} from "@/types/content";

const contentDirectory = path.join(process.cwd(), "content", "data");
const statuses: PublicationStatus[] = ["published", "draft", "planned"];
const forbiddenTerms = ["production-ready", "production system"];
const pairedCollections = [
  "snapshot",
  "experience",
  "earlierExperience",
  "skills",
  "focus",
  "projects",
  "caseStudies",
  "labs",
  "architectureNotes",
  "education",
  "languages",
  "volunteer",
  "certifications",
] as const;

let cachedDictionaries: Record<Locale, SiteDictionary> | undefined;

export function getDictionary(locale: Locale): SiteDictionary {
  return getDictionaries()[locale];
}

export function getDictionaries(): Record<Locale, SiteDictionary> {
  if (!cachedDictionaries) {
    const dictionaries = {
      en: loadDictionary("en"),
      es: loadDictionary("es"),
    };

    validateLocalePair(dictionaries.en, dictionaries.es);
    cachedDictionaries = dictionaries;
  }

  return cachedDictionaries;
}

export function validateDictionaries(): void {
  cachedDictionaries = undefined;
  getDictionaries();
}

function loadDictionary(locale: Locale): SiteDictionary {
  const filePath = path.join(contentDirectory, `${locale}.yml`);
  const raw = fs.readFileSync(filePath, "utf8");
  const data = parse(raw) as unknown;

  validateNoForbiddenText(raw, `${locale}.yml`);

  if (/Ã|Â|�/.test(raw)) {
    throw new Error(`${locale}.yml contains mojibake characters.`);
  }

  const dictionary = asRecord(data, `${locale}.yml`);

  return {
    labels: validateLabels(dictionary.labels, locale),
    navigation: validateNavigation(dictionary.navigation, locale),
    profile: validateProfile(dictionary.profile, locale),
    experienceSearch: validateExperienceSearch(dictionary.experienceSearch, locale),
    snapshot: validatePublishableItems(dictionary.snapshot, `${locale}.snapshot`),
    experience: validateExperience(dictionary.experience, `${locale}.experience`),
    earlierExperience: validateExperience(dictionary.earlierExperience, `${locale}.earlierExperience`),
    skills: validateSkills(dictionary.skills, `${locale}.skills`),
    focus: validatePublishableItems(dictionary.focus, `${locale}.focus`),
    projects: validatePublishableItems(dictionary.projects, `${locale}.projects`),
    caseStudies: validatePublishableItems(dictionary.caseStudies, `${locale}.caseStudies`),
    labs: validatePublishableItems(dictionary.labs, `${locale}.labs`),
    architectureNotes: validatePublishableItems(dictionary.architectureNotes, `${locale}.architectureNotes`),
    education: validateFacts(dictionary.education, `${locale}.education`),
    languages: validateFacts(dictionary.languages, `${locale}.languages`),
    volunteer: validateFacts(dictionary.volunteer, `${locale}.volunteer`),
    certifications: validateCertifications(dictionary.certifications, `${locale}.certifications`),
    contact: validateContact(dictionary.contact, locale),
  };
}

function validateExperienceSearch(value: unknown, context: string): ExperienceSearchPreviewContent {
  const search = asRecord(value, `${context}.experienceSearch`);
  for (const key of ["label", "message"] as const) {
    requireString(search[key], `${context}.experienceSearch.${key}`);
  }

  return search as ExperienceSearchPreviewContent;
}

function validateLocalePair(en: SiteDictionary, es: SiteDictionary): void {
  for (const collection of pairedCollections) {
    const enIds = en[collection].map((item) => item.id).join("|");
    const esIds = es[collection].map((item) => item.id).join("|");

    if (enIds !== esIds) {
      throw new Error(`Locale content IDs do not match for ${collection}.`);
    }
  }

  const yape = en.experience.find((entry) => entry.id === "yape-bcp");
  if (!yape || yape.role !== "Senior Software Engineer") {
    throw new Error("Yape / BCP must be Senior Software Engineer.");
  }

  const esYape = es.experience.find((entry) => entry.id === "yape-bcp");
  if (!esYape || esYape.role !== "Senior Software Engineer") {
    throw new Error("Yape / BCP must be Senior Software Engineer in Spanish content.");
  }
}

function validateLabels(value: unknown, context: string): Labels {
  const labels = asRecord(value, `${context}.labels`);
  const required: Array<keyof Labels> = [
    "architectureNotes",
    "badges",
    "caseStudies",
    "contact",
    "currentFocus",
    "downloadCv",
    "experience",
    "earlierExperience",
    "github",
    "labs",
    "linkedin",
    "projects",
    "professionalSnapshot",
    "skills",
    "switchLanguage",
    "printCv",
    "education",
    "languages",
    "volunteer",
    "certifications",
  ];

  for (const key of required) {
    requireString(labels[key], `${context}.labels.${key}`);
  }

  return labels as Labels;
}

function validateNavigation(value: unknown, context: string): NavigationLabels {
  const navigation = asRecord(value, `${context}.navigation`);
  for (const key of ["snapshot", "experience", "skills", "focus"] as const) {
    requireString(navigation[key], `${context}.navigation.${key}`);
  }

  return navigation as NavigationLabels;
}

function validateProfile(value: unknown, context: string): ProfileContent {
  const profile = asRecord(value, `${context}.profile`);
  for (const key of ["name", "displayName", "brand", "role", "headline", "summary"] as const) {
    requireString(profile[key], `${context}.profile.${key}`);
  }
  requireStringArray(profile.badges, `${context}.profile.badges`);
  const cv = asRecord(profile.cv, `${context}.profile.cv`);
  if (typeof cv.enabled !== "boolean") {
    throw new Error(`${context}.profile.cv.enabled must be boolean.`);
  }
  if (cv.href !== undefined) {
    requireString(cv.href, `${context}.profile.cv.href`);
  }

  return profile as ProfileContent;
}

function validatePublishableItems(value: unknown, context: string): PublishableItem[] {
  return requireArray(value, context).map((item, index) => {
    const record = asRecord(item, `${context}[${index}]`);
    validatePublishableBase(record, `${context}[${index}]`);
    requireString(record.title, `${context}[${index}].title`);
    requireString(record.summary, `${context}[${index}].summary`);
    requireStringArray(record.tags, `${context}[${index}].tags`);
    if (record.highlights !== undefined) {
      requireStringArray(record.highlights, `${context}[${index}].highlights`);
    }
    return record as PublishableItem;
  });
}

function validateExperience(value: unknown, context: string): ExperienceEntry[] {
  return requireArray(value, context).map((item, index) => {
    const record = asRecord(item, `${context}[${index}]`);
    validatePublishableBase(record, `${context}[${index}]`);
    for (const key of ["title", "summary", "company", "role", "location", "period"] as const) {
      requireString(record[key], `${context}[${index}].${key}`);
    }
    requireStringArray(record.tags, `${context}[${index}].tags`);
    if (record.highlights !== undefined) {
      requireStringArray(record.highlights, `${context}[${index}].highlights`);
    }
    return record as ExperienceEntry;
  });
}

function validateSkills(value: unknown, context: string): SkillGroup[] {
  return requireArray(value, context).map((item, index) => {
    const record = asRecord(item, `${context}[${index}]`);
    requireString(record.id, `${context}[${index}].id`);
    requireString(record.title, `${context}[${index}].title`);
    requireStatus(record.status, `${context}[${index}].status`);
    requireStringArray(record.skills, `${context}[${index}].skills`);
    validateOrder(record.order, `${context}[${index}].order`);
    return record as SkillGroup;
  });
}

function validateFacts(value: unknown, context: string): CvFact[] {
  return requireArray(value, context).map((item, index) => {
    const record = asRecord(item, `${context}[${index}]`);
    requireString(record.id, `${context}[${index}].id`);
    requireString(record.title, `${context}[${index}].title`);
    requireStatus(record.status, `${context}[${index}].status`);
    validateOrder(record.order, `${context}[${index}].order`);
    if (record.detail !== undefined) {
      requireString(record.detail, `${context}[${index}].detail`);
    }
    if (record.meta !== undefined) {
      requireString(record.meta, `${context}[${index}].meta`);
    }
    return record as CvFact;
  });
}

function validateCertifications(value: unknown, context: string): Certification[] {
  return requireArray(value, context).map((item, index) => {
    const record = asRecord(item, `${context}[${index}]`);
    requireString(record.id, `${context}[${index}].id`);
    requireString(record.title, `${context}[${index}].title`);
    requireString(record.issuer, `${context}[${index}].issuer`);
    requireStatus(record.status, `${context}[${index}].status`);
    validateOrder(record.order, `${context}[${index}].order`);
    if (record.meta !== undefined) {
      requireString(record.meta, `${context}[${index}].meta`);
    }
    if (record.url !== undefined) {
      requireString(record.url, `${context}[${index}].url`);
    }
    return record as Certification;
  });
}

function validateContact(value: unknown, context: string): SiteDictionary["contact"] {
  const contact = asRecord(value, `${context}.contact`);
  for (const key of ["github", "linkedin", "email", "brand"] as const) {
    requireString(contact[key], `${context}.contact.${key}`);
  }
  if (contact.phone !== undefined) {
    requireString(contact.phone, `${context}.contact.phone`);
  }
  if (contact.phoneLabel !== undefined) {
    requireString(contact.phoneLabel, `${context}.contact.phoneLabel`);
  }
  return contact as SiteDictionary["contact"];
}

function validatePublishableBase(record: Record<string, unknown>, context: string): void {
  requireString(record.id, `${context}.id`);
  requireStatus(record.status, `${context}.status`);
  validateOrder(record.order, `${context}.order`);
}

function validateNoForbiddenText(raw: string, context: string): void {
  const normalized = raw.toLowerCase();
  for (const term of forbiddenTerms) {
    if (normalized.includes(term)) {
      throw new Error(`${context} contains forbidden wording: ${term}`);
    }
  }
}

function asRecord(value: unknown, context: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${context} must be an object.`);
  }
  return value as Record<string, unknown>;
}

function requireArray(value: unknown, context: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${context} must be an array.`);
  }
  return value;
}

function requireString(value: unknown, context: string): void {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${context} must be a non-empty string.`);
  }
}

function requireStringArray(value: unknown, context: string): void {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || item.trim().length === 0)) {
    throw new Error(`${context} must be an array of non-empty strings.`);
  }
}

function requireStatus(value: unknown, context: string): void {
  if (!statuses.includes(value as PublicationStatus)) {
    throw new Error(`${context} must be one of ${statuses.join(", ")}.`);
  }
}

function validateOrder(value: unknown, context: string): void {
  if (value !== undefined && typeof value !== "number") {
    throw new Error(`${context} must be a number when present.`);
  }
}
