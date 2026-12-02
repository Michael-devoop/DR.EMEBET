import { Container } from "@/components/ui/container";

type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="bg-tint">
      <Container className="py-12 sm:py-16">
        <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg">{description}</p>
        ) : null}
      </Container>
    </div>
  );
}
