"use client";

import { useEffect } from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24">
      <h1 className="text-4xl">This page didn’t load</h1>
      <p className="mt-4">Try again. If it keeps happening, please call us.</p>
      <button
        type="button"
        onClick={() => retry()}
        className={buttonStyles("primary", "mt-8")}
      >
        Try again
      </button>
    </Container>
  );
}
