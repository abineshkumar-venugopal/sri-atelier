import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import Reveal from "@/components/Reveal";
import ValueCard from "@/components/ValueCard";
import PracticeMap from "@/components/PracticeMap";
import Footer from "@/components/Footer";
import { ContactTrigger } from "@/components/ContactDialog";
import { Button } from "@/components/ui/button";
import { eyebrowClass, sectionTitleClass } from "@/components/ui/typography";
import { values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sri Atelier is a Puducherry-based architecture and interior design studio creating beautiful, functional, and comfortable spaces.",
};

const valueDelays = [undefined, 1, 2, 3] as const;

export default function AboutPage() {
  return (
    <>
      <div className="relative overflow-hidden bg-paper px-6 pt-35 pb-12 md:px-15 md:pt-45 md:pb-14">
        <div className="relative z-[2]">
          <h1 className="font-display text-[clamp(3rem,6.8vw,6.8rem)] font-light leading-[0.9] tracking-[-0.02em] text-black">
            About SRI ATELIER
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-8 flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.16em]"
          >
            <Link
              href="/"
              className="text-terracotta transition-colors duration-300 hover:text-terracotta-dark"
            >
              Home
            </Link>
            <ArrowRightIcon
              aria-hidden="true"
              className="size-3.5 text-terracotta"
            />
            <span className="text-ash">About</span>
          </nav>
        </div>
      </div>

      <section className="relative isolate overflow-hidden px-6 pt-0 pb-25 md:px-15 md:pb-32">
        <Image
          src="/About-SRI-ATELIER-background.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none absolute inset-0 z-0 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-paper/15"
        />
        <div className="relative z-[2] mx-auto max-w-4xl text-center">
          <Reveal
            as="h2"
            className="mx-auto mb-8 max-w-none whitespace-nowrap font-display text-[clamp(1rem,3.5vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink"
          >
            Designing spaces, <em>creating experiences</em>
          </Reveal>
          {/* <Reveal
            as="p"
            className={`${eyebrowClass} text-center font-semibold`}
            direction="left"
          >
            About SRI ATELIER
          </Reveal> */}
          <Reveal
            as="p"
            className="mx-auto mb-8 max-w-none font-display text-2xl font-normal leading-[1.7] text-ink"
          >
            Sri Atelier is a Puducherry-based architecture and interior design
            <br className="hidden sm:block" />
            studio focused on creating beautiful, functional, and comfortable
            spaces.
          </Reveal>
          <Reveal
            as="p"
            className="mx-auto mb-8 max-w-3xl text-base leading-[1.9] text-ash"
            delay={1}
          >
            We turn ideas into thoughtful designs through creative planning,
            quality work, and attention to detail. Every project is designed
            around the client&apos;s needs and vision.
          </Reveal>
          <Reveal
            as="p"
            className="font-display text-[1.35rem] italic leading-[1.6] text-ink"
            delay={2}
          >
            Sri Atelier – Thoughtful Design. Timeless Spaces.
          </Reveal>
        </div>
      </section>

      <div className="bg-stone px-6 py-20 md:px-15">
        <p className={eyebrowClass}>Our Design Philosophy</p>
        <Reveal as="h2" className={sectionTitleClass}>
          The Ideas
          <br />
          <em>Behind Every Space</em>
        </Reveal>
        <div className="mt-13 grid grid-cols-2 md:grid-cols-4">
          {values.map((value, i) => (
            <ValueCard key={value.num} value={value} delay={valueDelays[i]} />
          ))}
        </div>
      </div>

      <PracticeMap />

      {/* <div className="flex flex-col items-center justify-between gap-8 bg-mist px-6 py-25 md:flex-row md:gap-0 md:px-15">
        <div>
          <h2 className="mb-3 font-display text-[clamp(2.5rem,4vw,4rem)] font-light italic">
            Work
            <br />
            <em>With Us</em>
          </h2>
          <p className="text-[0.9rem] text-ash">
            Every great space starts with a conversation.
          </p>
        </div>
        <ContactTrigger>
          <Button variant="dark">Get In Touch →</Button>
        </ContactTrigger>
      </div> */}

      <Footer />
    </>
  );
}
