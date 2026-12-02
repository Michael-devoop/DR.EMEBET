export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  publishedAt: string;
  paragraphs: string[];
};
