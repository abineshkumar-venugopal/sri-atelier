import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";

import Parallax from "@/components/Parallax";
import Carousel from "@/components/Carousel";
import OrientationImage from "@/components/OrientationImage";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import ProcessBackground from "@/components/ProcessBackground";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Stats from "@/components/Stats";
import LogoMarquee from "@/components/LogoMarquee";
import ServiceMarque from "@/components/ServiceMarque";
import { ContactTrigger } from "@/components/ContactDialog";
import { Button } from "@/components/ui/button";
import { eyebrowClass, sectionTitleClass } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import {
  projects,
  services,
  processSteps,
  homeCarouselSlugs,
  homeFeaturedSlugs,
  testimonials,
  stats,
  clients,
} from "@/lib/data";

const carouselItems = homeCarouselSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

const featuredItems = homeFeaturedSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

const serviceDelays = [undefined, 1, 2, undefined, 1, 2] as const;
const featuredDelays = [undefined, 1, 2, 3, undefined, 1] as const;
const heroSlides = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=80&fit=crop",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=80&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=80&fit=crop",
  "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1800&q=80&fit=crop",
  "https://images.unsplash.com/photo-1722188166196-a68440b0bc0d?w=1800&q=80&fit=crop",
  "https://images.unsplash.com/photo-1782803432396-e168aa0e54a1?w=1800&q=80&fit=crop",
] as const;

/** Section padding shared by most bands on this page. */
const sectionPadding = "px-6 py-25 md:px-15";

export default function HomePage() {
  return (
    <>
      <section className="relative flex h-screen min-h-175 items-end overflow-hidden pb-24">
        <Parallax
          className="absolute inset-0 h-[115%] will-change-transform"
          src={heroSlides[0]}
          alt=""
          mode="scroll"
          factor={0.38}
          preload
          imgClassName="object-[center_30%]"
          slides={heroSlides}
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgb(42_38_34/25%)] to-[rgb(42_38_34/50%)]" />

        {/* Same side padding as the unscrolled nav, so the copy's left edge
            lines up under the logo. */}
        <div className="relative z-[2] w-full px-10 text-left text-paper md:px-28">
          {/* Staggered entrance: each line animates in 200-250ms after the last. */}
          {/* <p className="mb-7 animate-fade-up text-eyebrow uppercase tracking-[0.3em] text-stone opacity-0 [animation-delay:0.3s]">
            Architecture &amp; Design Studio · Est. 2008
          </p> */}
          <h1 className="mb-7 animate-fade-up font-display text-[clamp(4rem,9vw,9rem)] font-light leading-[0.92] tracking-[-0.02em] opacity-0 [animation-delay:0.5s] [animation-duration:1.1s] max-md:text-[3.5rem]">
            Spaces that
            <br />
            <em className="italic text-terracotta-light">define</em> lives.
          </h1>
          <p className="mb-14 animate-fade-up text-[0.9rem] font-light tracking-[0.05em] text-paper/70 opacity-0 [animation-delay:0.75s]">
            We craft architecture that stands at the intersection of beauty and
            purpose.
          </p>
          {/* <div className="flex animate-fade-up justify-start gap-4 opacity-0 [animation-delay:1s]">
            <Button asChild variant="light">
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/quote">Get Quote</Link>
            </Button>
          </div> */}
        </div>

        <div className="absolute bottom-10 left-1/2 z-[2] flex -translate-x-1/2 animate-fade-in flex-col items-center gap-2.5 text-micro uppercase tracking-[0.2em] text-paper/50 opacity-0 [animation-delay:1.5s]">
          {/* <span>Scroll</span> */}
          <div className="h-12.5 w-px animate-scroll-pulse bg-gradient-to-b from-paper/50 to-transparent" />
        </div>
      </section>

      <section className="bg-paper pt-25 pb-20">
        <div className="px-6 md:px-15">
          <Reveal as="p" direction="up" className={eyebrowClass}>
            Selected Works
          </Reveal>
          <Reveal
            as="h2"
            className={sectionTitleClass}
            delay={1}
            direction="up"
          >
            Recent
            <br />
            Projects
          </Reveal>
        </div>
        <Reveal delay={2} direction="up" className="home-image-reveal">
          <Carousel items={carouselItems} />
        </Reveal>
      </section>

      <div
        className={cn(
          "grid items-center gap-20 bg-mist px-6 py-25 md:grid-cols-2 md:px-15",
        )}
      >
        <Reveal
          as="div"
          direction="up"
          className="home-image-reveal group relative h-115 overflow-hidden"
        >
          <OrientationImage
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&fit=crop"
            alt="SRI ATELIER studio"
            fill
            className="home-image-entrance transition-transform duration-800 ease-forma group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>

        <div>
          <Reveal as="p" direction="up" className={eyebrowClass}>
            About SRI ATELIER
          </Reveal>
          <Reveal
            as="h2"
            className={sectionTitleClass}
            delay={1}
            direction="up"
          >
            Creating spaces
            <br />
            with purpose
            <br />
            and vision.
          </Reveal>
          <Reveal
            as="p"
            className="mb-5 text-[1.05rem] leading-[1.9] text-ash"
            delay={2}
            direction="up"
          >
            Sri Atelier is an architecture and interior design studio based in
            Puducherry, dedicated to designing spaces that combine aesthetics,
            functionality, and thoughtful planning.
          </Reveal>
          <Reveal
            as="p"
            className="mb-5 text-[1.05rem] leading-[1.9] text-ash"
            delay={3}
            direction="up"
          >
            We focus on understanding each client&apos;s needs and transforming
            their ideas into practical, elegant, and timeless designs.
          </Reveal>
          <Reveal
            as="p"
            className="mb-5 font-display text-[1.25rem] italic leading-[1.7] text-ink"
            delay={4}
            direction="up"
          >
            Thoughtful design. Timeless spaces.
          </Reveal>
          <Reveal as="div" delay={4} direction="up">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 border-b border-ink pb-0.5 text-[0.75rem] uppercase tracking-[0.15em] text-ink transition-all duration-300 hover:gap-5 hover:border-terracotta hover:text-terracotta"
            >
              Our story →
            </Link>
          </Reveal>
        </div>
      </div>

      <Stats items={stats} />

      <Reveal direction="up">
        <LogoMarquee items={clients} />
      </Reveal>

      <section
        id="services"
        className={cn(sectionPadding, "scroll-mt-24 bg-mist")}
      >
        <Reveal
          as="div"
          direction="left"
          effect="slide"
          className={eyebrowClass}
        >
          What We Do
        </Reveal>
        <Reveal
          as="h2"
          className={sectionTitleClass}
          delay={1}
          direction="right"
          effect="slide"
        >
          Services
        </Reveal>
        {/* gap-px over a hairline background is what draws the rules between
            tiles — each card paints its own ink over the top. */}
        <div className="mt-14 grid gap-px bg-fog/70 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard
              key={service.name}
              service={service}
              delay={serviceDelays[i]}
              direction={i % 2 === 0 ? "left" : "right"}
            />
          ))}
        </div>
      </section>

      <div className="relative flex h-[60vh] min-h-100 items-center justify-center overflow-hidden">
        <Parallax
          // Overhang matches the factor below, so the image always covers.
          className="absolute inset-x-0 -inset-y-[50%] will-change-transform"
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85&fit=crop"
          alt="Luxury residential architecture"
          mode="center"
          factor={0.5}
        />
        <div className="absolute inset-0 z-[1] bg-[rgb(42_38_34/45%)]" />
        <Reveal
          as="div"
          direction="up"
          className="liquid-quote-reveal relative z-[2] px-10 text-center text-paper"
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute h-0 w-0"
            focusable="false"
          >
            <filter
              id="liquid-glass-type"
              x="-8%"
              y="-12%"
              width="116%"
              height="124%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.025 0.08"
                numOctaves="1"
                seed="8"
                result="glassRipple"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="glassRipple"
                scale="1.1"
                xChannelSelector="R"
                yChannelSelector="G"
                result="refractedText"
              />
              <feGaussianBlur
                in="SourceAlpha"
                stdDeviation="0.65"
                result="softEdge"
              />
              <feSpecularLighting
                in="softEdge"
                surfaceScale="2.2"
                specularConstant="0.75"
                specularExponent="18"
                lightingColor="#fff4e2"
                result="edgeLight"
              >
                <feDistantLight azimuth="225" elevation="52" />
              </feSpecularLighting>
              <feComposite
                in="edgeLight"
                in2="SourceAlpha"
                operator="in"
                result="beveledHighlight"
              />
              <feBlend
                in="refractedText"
                in2="beveledHighlight"
                mode="screen"
              />
            </filter>
          </svg>
          <blockquote className="liquid-quote mx-auto w-[90vw] max-w-none font-display text-[clamp(3.5rem,9vw,7rem)] font-bold italic leading-[1.15]">
            {[
              ["Architecture", "is", "the"],
              ["poetry", "of", "space", "and", "design"],
            ].map((line, lineIndex) => (
              <span className="block" key={lineIndex}>
                {line.map((word, wordIndex) => {
                  const index = lineIndex === 0 ? wordIndex : wordIndex + 3;
                  return (
                    <Fragment key={word}>
                      {wordIndex > 0 && " "}
                      <span
                        className="liquid-quote__word"
                        style={{
                          transitionDelay: `${index * 55}ms`,
                        }}
                      >
                        {word}
                      </span>
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </blockquote>
        </Reveal>
      </div>

      <Reveal direction="right">
        <ServiceMarque items={services} />
      </Reveal>

      <section className="px-6 py-10 md:px-15">
        <Reveal as="p" direction="up" className={eyebrowClass}>
          Portfolio
        </Reveal>
        <Reveal as="h2" className={sectionTitleClass} delay={1} direction="up">
          Featured
          <br />
          Projects
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-0.5 md:grid-cols-3">
          {featuredItems.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              delay={featuredDelays[i]}
              direction="up"
              popupImageOnReveal
            />
          ))}
        </div>
      </section>

      <section
        id="process"
        className={cn(
          sectionPadding,
          "relative isolate scroll-mt-24 overflow-hidden bg-mist",
        )}
      >
        <ProcessBackground />
        <div className="relative z-10">
          <Reveal
            as="p"
            direction="left"
            effect="slide"
            className={eyebrowClass}
          >
            How We Work
          </Reveal>
          <Reveal
            as="h2"
            className={sectionTitleClass}
            delay={1}
            direction="right"
            effect="slide"
          >
            Our Process
          </Reveal>
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      <section className="bg-paper px-6 py-30 md:px-15">
        <Reveal as="p" direction="up" className={eyebrowClass}>
          In Their Words
        </Reveal>
        <Reveal as="h2" className={sectionTitleClass} delay={1} direction="up">
          Client
          <br />
          Stories
        </Reveal>
        <Reveal delay={2} direction="up">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </section>

      <div className="relative overflow-hidden bg-stone px-6 py-30 text-center md:px-15">
        <Image
          src="/art_illustration_background.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none absolute inset-0 z-0 object-cover object-[center_65%]"
        />

        {/* Oversized SRI ATELIER watermark */}
        <img
          src="/name_black.png"
          alt=""
          aria-hidden="true"
          className="
      pointer-events-none
      absolute
      top-6
      left-1/2
      z-0
      w-[80vw]
      max-w-[1100px]
      -translate-x-1/2
      opacity-[0.06]
    "
        />

        <div className="relative z-[1]">
          <Reveal
            as="h2"
            direction="up"
            className="mb-12 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-light italic leading-[1.1] text-ink"
          >
            Ready to
            <br />
            <em>build something</em>
            <br />
            extraordinary?
          </Reveal>

          <Reveal as="div" delay={1} direction="up">
            <ContactTrigger>
              <Button variant="accent">Contact →</Button>
            </ContactTrigger>
          </Reveal>
        </div>
      </div>

      <Reveal direction="up">
        <Footer />
      </Reveal>
    </>
  );
}
