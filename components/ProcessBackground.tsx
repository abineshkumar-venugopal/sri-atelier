import Image from "next/image";

export default function ProcessBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Image
        src="/process-before.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute h-0 w-0"
      >
        <defs>
          <clipPath id="process-reveal-clip" clipPathUnits="objectBoundingBox">
            <path data-process-reveal-clip d="M 0 0 L 1 0 L 1 0 L 0 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div
        className="absolute inset-0"
        style={{ clipPath: "url(#process-reveal-clip)" }}
      >
        <Image
          src="/process-after.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-paper/15" />
    </div>
  );
}
