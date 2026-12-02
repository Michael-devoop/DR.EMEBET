import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PostArticle } from "@/features/blog/components/post-article";
import { getPostBySlug, getPosts } from "@/features/blog/queries";

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      {params.then(({ slug }) => (
        <PostArticle slug={slug} />
      ))}
    </Suspense>
  );
}
