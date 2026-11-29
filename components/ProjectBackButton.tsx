"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ProjectBackButton({ modal = false }: { modal?: boolean }) {
  const router = useRouter();

  const className =
    "absolute left-6 top-6 z-20 rounded-full md:left-15 md:top-8";

  if (modal) {
    return (
      <Button
        type="button"
        variant="bordered"
        size="icon"
        className={className}
        onClick={() => router.back()}
        aria-label="Back to projects"
      >
        <ChevronLeft aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant="bordered"
      size="icon"
      className={className}
    >
      <Link href="/projects" aria-label="Back to projects">
        <ChevronLeft aria-hidden="true" />
      </Link>
    </Button>
  );
}
