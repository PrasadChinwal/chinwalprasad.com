export const site = {
  name: "Prasad Chinwal",
  role: "Lead Application Developer",
  org: "University of Illinois Springfield",
  department: "Information Technology Services",
  location: "Springfield, Illinois",
  timezone: "America/Chicago",
  github: "https://github.com/PrasadChinwal",
  description:
    "Full-stack software by Prasad Chinwal. Lead Application Developer at the University of Illinois Springfield. Laravel, Vue, and notes in Markdown.",
};

export const sections = [
  {
    href: "/work",
    index: "01",
    label: "Work",
    blurb: "Campus applications and the integrations around them.",
  },
  {
    href: "/projects",
    index: "02",
    label: "Projects",
    blurb: "Packages, a Mac app, and Terra.",
  },
  {
    href: "/notes",
    index: "03",
    label: "Notes",
    blurb: "Markdown from the work itself.",
  },
] as const;

export const facts = [
  { term: "Organization", detail: site.org },
  { term: "Department", detail: site.department },
  { term: "Role", detail: site.role },
  { term: "Place", detail: site.location },
] as const;

export const expertise = [
  ["Laravel", "Applications and packages."],
  ["PHP", ""],
  ["Vue", "Interfaces, including Vuetify."],
  ["TypeScript", ""],
  ["Swift", "Native macOS and SwiftUI."],
  ["Python", ""],
  ["Docker", ""],
  ["Integrations", "Microsoft Graph and the Box API."],
] as const;

export const projects = [
  {
    name: "Microsoft Graph",
    summary: "A Laravel package for mail, calendars, users, photos, and attachments.",
    stack: "PHP",
    href: "https://github.com/PrasadChinwal/laravel-microsoft-graph",
  },
  {
    name: "Box",
    summary: "A PHP package for working with the Box API.",
    stack: "PHP",
    href: "https://github.com/PrasadChinwal/box",
  },
  {
    name: "Mailee",
    summary: "A native macOS app for trapping SMTP mail while developing.",
    stack: "Swift",
    href: "https://github.com/PrasadChinwal/mailee",
  },
  {
    name: "Terra",
    summary: "A SwiftUI geography quiz built with MVVM.",
    stack: "Swift",
    href: "https://github.com/PrasadChinwal/Terra",
  },
] as const;

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function readingMinutes(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
