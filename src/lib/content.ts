import siteData from "@content/site.json";
import impactData from "@content/impact.json";
import programsData from "@content/programs.json";
import newsGalleryData from "@content/news-gallery.json";

export type ProgramProject = {
  title: string;
  location: string;
  description: string;
};

export type ProgramKeyFigure = {
  value: string;
  label: string;
  clientToConfirm: boolean;
};

export type ProgramArea = {
  index: string;
  slug: string;
  legacyId: string;
  name: string;
  shortTitle: string;
  microHeading: string;
  purpose: string;
  intro: string;
  sdfSays: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  keyFigures: ProgramKeyFigure[];
  projects: ProgramProject[];
};

export type FeaturedProject = {
  title: string;
  programSlug: string;
  programName: string;
  tab: string;
  location: string;
  highlightFigure: string;
  image: string;
  summary: string;
};

export type ImpactMetric = {
  id: string;
  value: string;
  label: string;
  caption: string;
  highlight: boolean;
  enabled: boolean;
  clientToConfirm: boolean;
};

export type FieldRegion = {
  id: string;
  region: string;
  focus: string;
  headline: string;
  description: string;
  programSlug: string;
  programLabel: string;
  image: string;
  imageAlt: string;
  statValue: string;
  statLabel: string;
};

export function getSiteData() {
  return siteData;
}

export function getImpactData() {
  return impactData as typeof impactData & { fieldRegions: FieldRegion[] };
}

export function getProgramsData(): {
  shapingIntro: string;
  featuredTabs: { id: string; label: string }[];
  featuredProjects: FeaturedProject[];
  programs: ProgramArea[];
} {
  return programsData;
}

export function getProgramBySlug(slug: string): ProgramArea | undefined {
  return programsData.programs.find((p) => p.slug === slug);
}

export function getNewsGalleryData() {
  return newsGalleryData;
}
