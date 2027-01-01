// Pure project rules shared by the public pages, the admin and the tests.
// No server-only imports here so it can be unit-tested and used in client components.
import type { Project } from "./types";

type Visibility = Pick<Project, "published" | "featured">;

/** Published decides whether a project is public at all. Missing value = published (older rows). */
export const isPublished = (p: Visibility) => p.published !== false;

/** Featured only highlights a project that is already published — it never overrides Published. */
export const isFeatured = (p: Visibility) => isPublished(p) && p.featured !== false;

const bySort = <T extends Pick<Project, "sort" | "id">>(a: T, b: T) => (a.sort ?? 0) - (b.sort ?? 0) || a.id - b.id;

/** Everything a visitor may see, in the admin's order. */
export function publishedProjects<T extends Project>(projects: T[]): T[] {
  return projects.filter(isPublished).sort(bySort);
}

/** Homepage "Featured Projects": published AND featured. */
export function featuredProjects<T extends Project>(projects: T[]): T[] {
  return projects.filter(isFeatured).sort(bySort);
}

/** A public project page: only for published projects (unpublished → not found). */
export function findPublicProject<T extends Project>(projects: T[], slug: string): T | null {
  return projects.find((p) => p.slug === slug && isPublished(p)) || null;
}

// ---------------------------------------------------------------- categories
// Web apps belong under Web. A separate Mobile App category also adds the project to Apps.

export type ProjectGroup = "applications" | "websites" | "ai";

export const PROJECT_FILTERS: { id: "all" | ProjectGroup; label: string }[] = [
  { id: "all", label: "All" },
  { id: "applications", label: "Apps" },
  { id: "websites", label: "Web" },
  { id: "ai", label: "AI" },
];

const APP_WORDS = new Set(["app", "apps", "application", "applications"]);
const NATIVE_WORDS = new Set(["mobile", "android", "ios", "desktop", "native"]);
const SITE_WORDS = new Set(["web", "pwa", "saas", "dashboard", "website", "websites", "site", "sites", "webpage", "webpages", "landing", "blog", "portfolio", "ecommerce"]);

const words = (category: string) =>
  category
    .toLowerCase()
    .replace(/e-commerce/g, "ecommerce")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Which visitor-facing groups a project belongs to. */
export function projectGroups(p: Pick<Project, "categories"> & Partial<Pick<Project, "tags">>): ProjectGroup[] {
  const found = new Set<ProjectGroup>();
  for (const c of p.categories || []) {
    const tokens = words(c);
    const web = tokens.some((word) => SITE_WORDS.has(word));
    if (web) found.add("websites");
    if (tokens.some((word) => NATIVE_WORDS.has(word)) || (!web && tokens.some((word) => APP_WORDS.has(word)))) {
      found.add("applications");
    }
  }
  if ([...(p.categories || []), ...(p.tags || [])].some(item => /\b(ai|artificial intelligence|gemini|openai|llm)\b/i.test(item))) found.add("ai");
  return (["applications", "websites", "ai"] as const).filter((g) => found.has(g));
}

/** Filter a list for the Projects page. "all" keeps everything. */
export function filterByGroup<T extends Project>(projects: T[], group: "all" | ProjectGroup): T[] {
  if (group === "all") return projects;
  return projects.filter((p) => projectGroups(p).includes(group));
}

export function parseGroup(value: string | null | undefined): "all" | ProjectGroup {
  return value === "applications" || value === "websites" || value === "ai" ? value : "all";
}

// ---------------------------------------------------------------- gallery
// Captioned screens for a project page, one per line: "image URL | Title | Short description".
// Images are shown whole (never cropped); the title and description sit below each one.

export type GalleryItem = { src: string; title: string; text: string };

/** Relative paths ("assets/x.webp") become site paths ("/assets/x.webp"); only https:// or / are kept. */
const galleryUrl = (u: string) => {
  const v = u.trim();
  if (/^https:\/\//i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(v)) return "";
  return v ? "/" + v.replace(/^\/+/, "") : "";
};

/** A line starting with ">" is a short note shown above the screens (e.g. "Design concepts with demo data"). */
export function galleryNote(text: string | null | undefined): string {
  return (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith(">"))
    .map((line) => line.slice(1).trim())
    .join(" ");
}

export function parseGallery(text: string | null | undefined): GalleryItem[] {
  return (text || "")
    .split("\n")
    .filter((line) => !line.trim().startsWith(">"))
    .map((line) => line.split("|").map((part) => part.trim()))
    .filter((parts) => parts[0])
    .map(([src, title = "", ...rest]) => ({ src: galleryUrl(src), title, text: rest.join(" | ").trim() }))
    .filter((item) => item.src);
}
