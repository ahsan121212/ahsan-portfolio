"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Enhancement only: the content remains visible if scripting is unavailable. */
export default function ScrollExperience() {
  const progress = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
      setShowTop(window.scrollY > Math.max(600, window.innerHeight * 0.85));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    resizeObserver?.observe(document.body);
    update();

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    if (!query.matches && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        let stagger = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting || (entry.target as HTMLElement).dataset.portfolioRevealed === "true") continue;
          (entry.target as HTMLElement).dataset.portfolioRevealed = "true";
          (entry.target as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(stagger++ * 65, 195)}ms`);
          entry.target.classList.add("portfolio-arrive");
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0, rootMargin: "0px 0px -36px 0px" });
      document.querySelectorAll("main .section-heading, main [data-reveal]").forEach((el) => {
        const element = el as HTMLElement;
        if (element.dataset.portfolioRevealed === "true") return;
        if (element.getBoundingClientRect().top > window.innerHeight * 0.8) observer?.observe(element);
        else element.dataset.portfolioRevealed = "true";
      });
    }
    // Remove the animation class after it finishes. The persistent DOM marker
    // prevents replay even on repeated observer setup or theme changes.
    const finishReveal = (event: AnimationEvent) => {
      if (event.animationName === "refined-rise" && event.target instanceof HTMLElement &&
          event.target.dataset.portfolioRevealed === "true") {
        event.target.classList.remove("portfolio-arrive");
      }
    };
    document.addEventListener("animationend", finishReveal);
    document.addEventListener("animationcancel", finishReveal);
    // A local, pointer-following sheen on the hero and the card actually under
    // the cursor. Never attach it for coarse/touch pointers or reduced motion.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let pointerFrame = 0;
    let target: HTMLElement | null = null;
    let x = 0, y = 0;
    const updatePointer = () => {
      pointerFrame = 0;
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      target.style.setProperty("--spot-x", `${x - bounds.left}px`);
      target.style.setProperty("--spot-y", `${y - bounds.top}px`);
    };
    const onPointer = (event: PointerEvent) => {
      if (!finePointer.matches || query.matches || event.pointerType !== "mouse") return;
      const element = event.target instanceof Element ? event.target : null;
      const next = element?.closest<HTMLElement>(".portfolio-card-shadow, .career-card, .hero-summary-item, .hero-section") ?? null;
      if (next !== target) {
        target?.classList.remove("pointer-lit");
        target = next;
        target?.classList.add("pointer-lit");
      }
      if (!target) return;
      x = event.clientX;
      y = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(updatePointer);
    };
    const resetPointer = () => {
      target?.classList.remove("pointer-lit");
      target = null;
    };
    document.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    return () => {
      observer?.disconnect();
      document.removeEventListener("animationend", finishReveal);
      document.removeEventListener("animationcancel", finishReveal);
      document.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      cancelAnimationFrame(pointerFrame);
      resetPointer();
      resizeObserver?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="reading-progress"><div ref={progress} /></div>
      {showTop && (
        <button
          type="button"
          aria-label="Back to top of portfolio"
          title="Back to top"
          className="floating-top"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </button>
      )}
    </>
  );
}
