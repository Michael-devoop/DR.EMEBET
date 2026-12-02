import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Container } from "@/components/ui/container";
import { PostList } from "@/features/blog/components/post-list";
import { getPosts } from "@/features/blog/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical advice on looking after your teeth and gums.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Blog"
        description="Practical advice on looking after your teeth and gums."
      />
      <Container className="py-12">
        <PostList posts={getPosts()} />
      </Container>
    </>
  );
}
