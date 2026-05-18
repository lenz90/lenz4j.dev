import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CvPage } from "@/components/cv/cv-page";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExperienceSearchSection } from "@/components/sections/experience-search-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OptionalContentSection } from "@/components/sections/optional-content-section";
import { getDictionaries, getDictionary, validateDictionaries } from "@/i18n/dictionaries";
import type { PublishableItem } from "@/types/content";

describe("portfolio v1", () => {
  it("renders the English hero with the public display name", () => {
    const dictionary = getDictionary("en");

    render(<HeroSection contact={dictionary.contact} labels={dictionary.labels} profile={dictionary.profile} />);

    expect(screen.getByRole("heading", { level: 1, name: "Lizardo Mamani" })).toBeInTheDocument();
    expect(screen.getByText(/Passionate about technology and innovation/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Portrait of Lizardo Mamani" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: dictionary.labels.linkedin })).toHaveAttribute(
      "href",
      dictionary.contact.linkedin,
    );
    expect(screen.getByRole("link", { name: dictionary.labels.github })).toHaveAttribute(
      "href",
      dictionary.contact.github,
    );
    expect(screen.getByRole("link", { name: dictionary.labels.contact })).toHaveAttribute(
      "href",
      `mailto:${dictionary.contact.email}`,
    );
  });

  it("renders the Spanish hero with the public display name", () => {
    const dictionary = getDictionary("es");

    render(<HeroSection contact={dictionary.contact} labels={dictionary.labels} profile={dictionary.profile} />);

    expect(screen.getByRole("heading", { level: 1, name: "Lizardo Mamani" })).toBeInTheDocument();
  });

  it("does not render the Projects section when projects are empty", () => {
    const dictionary = getDictionary("en");
    const { container } = render(
      <OptionalContentSection id="projects" items={dictionary.projects} title={dictionary.labels.projects} />,
    );

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Projects")).not.toBeInTheDocument();
  });

  it("does not render the Case Studies section when case studies are empty", () => {
    const dictionary = getDictionary("en");
    const { container } = render(
      <OptionalContentSection id="case-studies" items={dictionary.caseStudies} title={dictionary.labels.caseStudies} />,
    );

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Case Studies")).not.toBeInTheDocument();
  });

  it("does not render draft or planned projects", () => {
    const items: PublishableItem[] = [
      { id: "draft", title: "Draft Project", summary: "Hidden", tags: [], status: "draft" },
      { id: "planned", title: "Planned Project", summary: "Hidden", tags: [], status: "planned" },
    ];

    const { container } = render(<OptionalContentSection id="projects" items={items} title="Projects" />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Draft Project")).not.toBeInTheDocument();
    expect(screen.queryByText("Planned Project")).not.toBeInTheDocument();
  });

  it("renders the English AI search preview as a compact in-progress note", () => {
    const dictionary = getDictionary("en");

    render(<ExperienceSearchSection search={dictionary.experienceSearch} />);

    expect(screen.getByRole("note", { name: "AI search in progress" })).toBeInTheDocument();
    expect(
      screen.getByText("AI search is in progress. I am currently designing this experience; it is not active yet."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /search/i })).not.toBeInTheDocument();
  });

  it("renders the Spanish AI search preview as a compact in-progress note", () => {
    const dictionary = getDictionary("es");

    render(<ExperienceSearchSection search={dictionary.experienceSearch} />);

    expect(screen.getByRole("note", { name: "Búsqueda con IA en progreso" })).toBeInTheDocument();
    expect(
      screen.getByText("La búsqueda con IA está en progreso. Actualmente estoy diseñando esta experiencia; todavía no está activa."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /búsqueda/i })).not.toBeInTheDocument();
  });

  it("renders published projects when present", () => {
    const items: PublishableItem[] = [
      { id: "published", title: "Published Project", summary: "Visible", tags: ["Java"], status: "published" },
    ];

    render(<OptionalContentSection id="projects" items={items} title="Projects" />);

    expect(screen.getByText("Published Project")).toBeInTheDocument();
  });

  it("does not render a CV download link when no PDF is configured", () => {
    const dictionary = getDictionary("en");

    render(<HeroSection contact={dictionary.contact} labels={dictionary.labels} profile={dictionary.profile} />);

    expect(screen.queryByText(dictionary.labels.downloadCv)).not.toBeInTheDocument();
  });

  it("renders the language toggle", () => {
    const dictionary = getDictionary("en");

    render(<SiteHeader locale="en" navigation={dictionary.navigation} />);

    const toggle = screen.getByRole("link", { name: "Switch to Spanish" });
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute("href", "/es");
  });

  it("renders Yape as Senior Software Engineer, not Lead Software Engineer", () => {
    const dictionary = getDictionary("en");

    render(<ExperienceSection entries={dictionary.experience} labels={dictionary.labels} />);

    const yapeCard = screen.getByText("Yape / BCP").closest("article");
    expect(yapeCard).not.toBeNull();
    expect(within(yapeCard as HTMLElement).getByText("Senior Software Engineer")).toBeInTheDocument();
    expect(within(yapeCard as HTMLElement).queryByText("Lead Software Engineer")).not.toBeInTheDocument();
  });

  it("keeps exact public role naming for current key roles", () => {
    const dictionary = getDictionary("en");

    render(<ExperienceSection entries={dictionary.experience} labels={dictionary.labels} />);

    const klaganCard = screen.getByText("K-Lagan / AXA Seguros").closest("article");
    const yapeCard = screen.getByText("Yape / BCP").closest("article");
    const bcpCard = screen.getByText("Banco de Crédito del Perú / BCP").closest("article");

    expect(klaganCard).not.toBeNull();
    expect(yapeCard).not.toBeNull();
    expect(bcpCard).not.toBeNull();
    expect(within(klaganCard as HTMLElement).getByText("Lead Software Engineer")).toBeInTheDocument();
    expect(within(yapeCard as HTMLElement).getByText("Senior Software Engineer")).toBeInTheDocument();
    expect(within(yapeCard as HTMLElement).queryByText("Lead Software Engineer")).not.toBeInTheDocument();
    expect(within(bcpCard as HTMLElement).getByText("Technical Lead")).toBeInTheDocument();
  });

  it("does not use production RAG wording in v1", () => {
    const english = JSON.stringify(getDictionary("en")).toLowerCase();
    const spanish = JSON.stringify(getDictionary("es")).toLowerCase();
    const combined = `${english} ${spanish}`;

    expect(combined).not.toContain("production-ready");
    expect(combined).not.toContain("production system");
  });

  it("renders the English printable CV with the real name", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.getByRole("heading", { level: 1, name: "Lizardo Enrique Mamani Sanchez" })).toBeInTheDocument();
    expect(screen.getByText(/Passionate about technology and innovation/)).toBeInTheDocument();
  });

  it("renders the Spanish printable CV with the real name", () => {
    const dictionary = getDictionary("es");

    render(<CvPage dictionary={dictionary} locale="es" />);

    expect(screen.getByRole("heading", { level: 1, name: "Lizardo Enrique Mamani Sanchez" })).toBeInTheDocument();
  });

  it("renders Yape correctly on the printable CV", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.getByText("Yape / BCP · Senior Software Engineer")).toBeInTheDocument();
    expect(screen.queryByText("Yape / BCP · Lead Software Engineer")).not.toBeInTheDocument();
  });

  it("allows the printable CV experience section to split across pages while keeping job entries together", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    const experienceSection = screen.getByText("Experience Summary").closest("section");
    const yapeEntry = screen.getByText("Yape / BCP · Senior Software Engineer").closest("article");
    const educationSection = screen.getByText("Education").closest("section");

    expect(experienceSection).not.toHaveClass("break-inside-avoid");
    expect(yapeEntry).toHaveClass("break-inside-avoid");
    expect(educationSection).toHaveClass("break-inside-avoid");
  });

  it("does not render empty optional public sections on the printable CV", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.queryByText("Projects")).not.toBeInTheDocument();
    expect(screen.queryByText("Case Studies")).not.toBeInTheDocument();
    expect(screen.queryByText("Engineering Lab")).not.toBeInTheDocument();
  });

  it("does not render earlier experience on the homepage experience section unless explicitly passed", () => {
    const dictionary = getDictionary("en");

    render(<ExperienceSection entries={dictionary.experience} labels={dictionary.labels} />);

    expect(screen.queryByText("Earlier Experience")).not.toBeInTheDocument();
    expect(screen.queryByText("TeamSoft SAC")).not.toBeInTheDocument();
  });

  it("renders future published earlier experience when present", () => {
    const dictionary = getDictionary("en");

    render(
      <ExperienceSection
        entries={[
          {
            id: "earlier-role",
            company: "Earlier Company",
            role: "Software Developer",
            location: "Lima, Peru",
            period: "2010 - 2012",
            title: "Earlier backend work",
            summary: "Earlier public-safe experience.",
            tags: ["Java"],
            status: "published",
          },
        ]}
        labels={dictionary.labels}
        title={dictionary.labels.earlierExperience}
      />,
    );

    expect(screen.getByText("Earlier Experience")).toBeInTheDocument();
    expect(screen.getByText("Earlier Company")).toBeInTheDocument();
  });

  it("uses the real public email", () => {
    expect(getDictionary("en").contact.email).toBe("lenz.90@gmail.com");
    expect(getDictionary("es").contact.email).toBe("lenz.90@gmail.com");
  });

  it("renders the Peru phone number only on the printable CV", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    const phoneLink = screen.getByRole("link", { name: "Peru / WhatsApp: +51 994 313 610" });
    expect(phoneLink).toHaveAttribute("href", "tel:+51994313610");
  });

  it("does not render the phone number on public non-CV contact surfaces", () => {
    const dictionary = getDictionary("en");
    const { rerender } = render(
      <HeroSection contact={dictionary.contact} labels={dictionary.labels} profile={dictionary.profile} />,
    );

    expect(screen.queryByText("+51 994 313 610")).not.toBeInTheDocument();

    rerender(<SiteFooter contact={dictionary.contact} labels={dictionary.labels} />);

    expect(screen.queryByText("+51 994 313 610")).not.toBeInTheDocument();
  });

  it("renders earlier experience on the printable CV", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.getByText("Earlier Experience")).toBeInTheDocument();
    expect(screen.getByText("Ayesa, TeamSoft SAC, MDP Consulting, 3DEV, B&G, Boticas Peruanas FASA · Java Programmer")).toBeInTheDocument();
  });

  it("uses corrected education date ranges in both locales", () => {
    const englishEducation = getDictionary("en").education;
    const spanishEducation = getDictionary("es").education;

    expect(englishEducation.map((item) => item.meta)).toEqual([
      "Sep 2023 - Sep 2025",
      "Jan 2015 - Sep 2020",
      "Apr 2025 - Sep 2025",
    ]);
    expect(spanishEducation.map((item) => item.meta)).toEqual([
      "Sep 2023 - Sep 2025",
      "Ene 2015 - Sep 2020",
      "Abr 2025 - Sep 2025",
    ]);
  });

  it("supports the 15+ years profile claim with earlier experience", () => {
    const dictionary = getDictionary("en");

    expect(dictionary.profile.summary).toContain("15+ years");
    expect(dictionary.earlierExperience.length).toBeGreaterThan(0);
  });

  it("renders curated credentials and a visible Credly verification URL on the printable CV", () => {
    const dictionary = getDictionary("en");

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.getByText("Credentials")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Microsoft Certified: Azure Fundamentals" })).toHaveAttribute(
      "href",
      "https://www.credly.com/badges/541cc523-905c-489e-9c85-1bc90c20e240/public_url",
    );
    expect(screen.getByText("Modern Java Mastery")).toBeInTheDocument();
    expect(screen.getByText("Designing Distributed Systems")).toBeInTheDocument();
    expect(screen.getByText("Kafka: Real-Time Event Systems")).toBeInTheDocument();
    expect(screen.getByText("Spring AI")).toBeInTheDocument();
    expect(screen.getByText("IBM Microservices Specialist")).toBeInTheDocument();
    expect(screen.getByText(/Verify all:/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "credly.com/users/lenz90" })).toHaveAttribute(
      "href",
      "https://www.credly.com/users/lenz90",
    );
  });

  it("does not render credentials when none are configured", () => {
    const dictionary = {
      ...getDictionary("en"),
      certifications: [],
    };

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.queryByText("Credentials")).not.toBeInTheDocument();
    expect(screen.queryByText("credly.com/users/lenz90")).not.toBeInTheDocument();
  });

  it("renders only published credentials when configured", () => {
    const dictionary = {
      ...getDictionary("en"),
      certifications: [
        {
          id: "published-cert",
          title: "Published Architecture Certification",
          issuer: "Credly Issuer",
          status: "published" as const,
        },
        {
          id: "draft-cert",
          title: "Draft Certification",
          issuer: "Credly Issuer",
          status: "draft" as const,
        },
      ],
    };

    render(<CvPage dictionary={dictionary} locale="en" />);

    expect(screen.getByText("Credentials")).toBeInTheDocument();
    expect(screen.getByText("Published Architecture Certification")).toBeInTheDocument();
    expect(screen.queryByText("Draft Certification")).not.toBeInTheDocument();
  });

  it("validates YAML dictionaries", () => {
    expect(() => validateDictionaries()).not.toThrow();
  });

  it("keeps matching IDs between English and Spanish YAML content", () => {
    const dictionaries = getDictionaries();
    const collections = [
      "snapshot",
      "experience",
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

    for (const collection of collections) {
      expect(dictionaries.es[collection].map((item) => item.id)).toEqual(
        dictionaries.en[collection].map((item) => item.id),
      );
    }
  });

  it("does not contain Spanish mojibake text", () => {
    const spanish = JSON.stringify(getDictionary("es"));

    expect(spanish).not.toMatch(/Ã|Â|�/);
  });
});
