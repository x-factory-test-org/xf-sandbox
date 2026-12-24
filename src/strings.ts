/** Turns text into a slug: lowercase, runs of non-alphanumerics become one dash, no leading or trailing dash. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Truncates text to max characters, appending "..." when it had to be cut. */
export function truncate(text: string, max: number): string {
  if (max < 3) throw new Error("max must be at least 3");
  return text.length <= max ? text : `${text.slice(0, max - 3)}...`;
}

/** Capitalizes the first letter of every word. */
export function titleCase(text: string): string {
  return text.replace(/\b\w/g, (c) => c.toUpperCase());
}
