import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { getPostBySlug } from "@/features/blog/queries";
import { formatDate } from "@/lib/format-date";

export function PostArticle({ slug }: { slug: string }) {
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <Container className="py-12">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">{post.title}</h1>
        <time dateTime={post.publishedAt} className="mt-4 block text-muted">
          {formatDate(post.publishedAt)}
        </time>
        <div className="mt-8 space-y-5 text-lg">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Container>
  );
}
