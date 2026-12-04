"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/blue_fit.png", alt: "Garment segmentation mask overlaid on a photo" },
  { src: "/techy_fit.png", alt: "Edge and keypoint trace of a detected outfit" },
  { src: "/techy_fit_framed.png", alt: "Detected garment region framed for embedding" },
  { src: "/blue_fit_mosaic.webp", alt: "Mosaic-patterned garment mask with trace overlay" },
];

// Left banner plays the slides in order; right banner starts two slides ahead
// so the two sides never show the same image at the same time.
const LEFT_ORDER = [0, 1, 2, 3];
const RIGHT_ORDER = [2, 3, 0, 1];

function Banner({ order, progress, side }) {
  // Map page progress (0..1) onto a position along the slide sequence.
  const pos = progress * (order.length - 1);
  return (
    <aside
      aria-hidden="true"
      className={`pointer-events-none fixed top-1/2 z-0 hidden -translate-y-1/2 xl:block ${
        side === "left" ? "left-10 2xl:left-20" : "right-10 2xl:right-20"
      } h-[calc((100vh-7rem)*0.7)] w-[calc(((100vw-56rem)/2-3.5rem)*0.7)] max-w-[15.4rem]`}
    >
      <div className="relative h-full w-full overflow-hidden border border-ink bg-ink">
        {order.map((slideIdx, seq) => {
          const opacity = Math.max(0, 1 - Math.abs(pos - seq));
          const slide = SLIDES[slideIdx];
          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt=""
              fill
              sizes="22rem"
              priority={seq === 0}
              className="object-cover"
              style={{
                opacity,
                // Slight drift so the handoff reads as a slide as well as a fade.
                transform: `translateY(${(seq - pos) * 6}%)`,
              }}
            />
          );
        })}
      </div>
      <p className="eyebrow mt-2 text-center">
        Fig. {Math.min(order.length, Math.round(pos) + 1)} / {order.length}
      </p>
    </aside>
  );
}

export default function SideBanners() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const clamped = Math.min(1, Math.max(0, p));
      // Reduced motion: snap between slides instead of continuously blending.
      const steps = SLIDES.length - 1;
      setProgress(reduce ? Math.round(clamped * steps) / steps : clamped);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Banner order={LEFT_ORDER} progress={progress} side="left" />
      <Banner order={RIGHT_ORDER} progress={progress} side="right" />
    </>
  );
}
