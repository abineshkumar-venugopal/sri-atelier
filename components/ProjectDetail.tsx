import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import Reveal from "@/components/Reveal";
import ProjectBackButton from "@/components/ProjectBackButton";
import ProjectGallery from "@/components/ProjectGallery";
import {
  categoryLabels,
  sectorLabels,
  projectImages,
  type Project,
} from "@/lib/data";

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-ash/35 pt-5">
      <span className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink">
        {label}
      </span>
      <span className="text-[0.78rem] uppercase tracking-[0.12em] text-ash">
        {value}
      </span>
    </div>
  );
}

export default function ProjectDetail({
  project,
  modal = false,
}: {
  project: Project;
  modal?: boolean;
}) {
  return (
    <>
      <div className="relative px-6 pt-20 pb-10 md:px-15 md:pt-28 md:pb-12">
        <ProjectBackButton modal={modal} />
        <Reveal
          as="h1"
          className="max-w-[1100px] font-display text-[clamp(2.5rem,5.1vw,5rem)] font-light leading-[0.95] tracking-[-0.02em] text-ink"
        >
          Project Detail
        </Reveal>
        <Reveal delay={1} className="mt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.16em]"
          >
            <Link href="/" className="text-terracotta transition-colors hover:text-terracotta-dark">
              Home
            </Link>
            <ArrowRightIcon aria-hidden="true" className="size-3.5 text-terracotta" />
            <Link href="/projects" className="text-terracotta transition-colors hover:text-terracotta-dark">
              Projects
            </Link>
            <ArrowRightIcon aria-hidden="true" className="size-3.5 text-terracotta" />
            <span className="truncate text-ash">{project.name}</span>
          </nav>
        </Reveal>
      </div>
      <div className="relative">
        <ProjectGallery images={projectImages(project)} name={project.name}>
          <div className="px-6 py-14 md:px-[15%] md:py-20">
            <Reveal
              as="h2"
              className="mb-8 font-display text-[clamp(1.875rem,3.4vw,3rem)] font-light tracking-[-0.01em] text-ink"
            >
              {project.name}
            </Reveal>
            <div className="grid gap-8 md:grid-cols-2">
              <Reveal as="p" delay={1} className="text-[0.95rem] leading-[1.9] text-ash">
                {project.description}
              </Reveal>
              <Reveal as="p" delay={2} className="text-[0.95rem] leading-[1.9] text-ash">
                The design brings together proportion, material, and light to
                create a clear and enduring architectural experience, shaped
                around the way the space is lived and used.
              </Reveal>
            </div>
            <Reveal
              as="div"
              delay={2}
              className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
            >
              <MetaItem label="Location" value={project.location} />
              <MetaItem
                label="Services"
                value={`${sectorLabels[project.sector]} · ${categoryLabels[project.category]}`}
              />
              <MetaItem label="Year" value={String(project.year)} />
              <MetaItem label="Sector" value={sectorLabels[project.sector]} />
            </Reveal>
          </div>
        </ProjectGallery>
      </div>
    </>
  );
}
