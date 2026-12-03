export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  categories: string[];
  description: string;
  client?: string;
  industry?: string;
  services?: string[];
  year?: string;
  liveUrl?: string;
  deliverables?: string[];
  gallery?: string[];
  /** Short line shown under the title on the Work listing. */
  subtitle?: string;
  /** Town / region the client is based in. */
  location?: string;
  /** Brand colour used to tint the project's cards and panels. */
  accent?: string;
  /** True when the project has a full long-form case study. */
  hasCaseStudy?: boolean;
}

export interface ManagedProject extends Project {
  isPublished: boolean;
  sortOrder: number;
  imagePublicId?: string;
}

/* =====================================================
   LONG-FORM CASE STUDIES
===================================================== */

export interface CaseStudyVisual {
  src: string;
  alt: string;
  /** desktop = shown in a browser frame, mobile = in a phone frame. */
  kind: "desktop" | "mobile";
}

export type CaseStudyBlock =
  /** One large desktop screen, full content width. */
  | { type: "wide"; visual: CaseStudyVisual }
  /** Two desktop screens side by side. */
  | { type: "pair"; visuals: [CaseStudyVisual, CaseStudyVisual] }
  /** A row of phone screens on a brand-coloured panel. */
  | { type: "phones"; visuals: CaseStudyVisual[] };

export interface CaseStudyChapter {
  eyebrow: string;
  title: string;
  body: string[];
  blocks: CaseStudyBlock[];
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  /** One-line promise shown under the title. */
  subtitle: string;
  /** One or two sentences used in cards, meta description and llms.txt. */
  summary: string;
  industry: string;
  location: string;
  /** Slugs from SERVICES in siteInfo.ts. */
  services: string[];
  /** Plain-language list of what was delivered. */
  deliverables: string[];
  year: string;
  status: "Live" | "In progress";
  liveUrl: string;
  /** Brand colours: accent for panels, ink for text placed on the accent. */
  accent: string;
  accentInk: string;
  cover: CaseStudyVisual;
  heroPhone: CaseStudyVisual;
  /** Large opening paragraph beside the About block. */
  intro: string;
  chapters: CaseStudyChapter[];
  /** A key line from the work, shown as a pull quote. */
  pullQuote?: { text: string; source: string };
  /** Facts the brand stands on, as shown on its website. */
  numbers: { value: string; label: string }[];
  faqs: CaseStudyFaq[];
}
