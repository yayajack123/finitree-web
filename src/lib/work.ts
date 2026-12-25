export function workThumbnail(slug: string) {
  return `/images/work/${slug}/work-thumbnail.webp`;
}

/** Short display label for a project category: "Website Development" -> "Website". */
export const categoryLabel = (c: string) => c.replace(/ Development$/, "");
