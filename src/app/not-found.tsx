import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4">The address may be wrong or the page may have moved.</p>
      <Link href="/" className={buttonStyles("primary", "mt-8")}>
        Go to the home page
      </Link>
    </Container>
  );
}
