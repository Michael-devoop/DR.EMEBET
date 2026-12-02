import Link from "next/link";
import type { Post } from "@/features/blog/types";
import { formatDate } from "@/lib/format-date";

type PostListProps = {
  posts: Post[];
  headingLevel?: "h2" | "h3";
};

export function PostList({
  posts,
  headingLevel: Heading = "h2",
}: PostListProps) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug} className="border-t border-line py-6">
          <article>
            <Heading className="text-2xl">
              <Link
                href={`/blog/${post.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {post.title}
              </Link>
            </Heading>
            <p className="mt-2">{post.excerpt}</p>
            <time
              dateTime={post.publishedAt}
              className="mt-3 block text-sm text-muted"
            >
              {formatDate(post.publishedAt)}
            </time>
          </article>
        </li>
      ))}
    </ul>
  );
}
