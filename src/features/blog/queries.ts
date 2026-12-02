import { posts } from "@/features/blog/data/posts";

/** Newest first. Swap the data source here when you add a CMS. */
export function getPosts() {
  return posts.toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
