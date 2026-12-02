import { Container } from "@/components/ui/container";

/** Reserves space while a page streams in, to limit layout shift. */
export function PageSkeleton() {
  return (
    <Container className="min-h-[60vh] py-12">
      <p role="status">Loading…</p>
    </Container>
  );
}
