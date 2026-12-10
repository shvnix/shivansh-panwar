"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ScrollExperience() {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section-heading h2, .tech-heading h2, .process-head h2, .detail-page h1").forEach((heading) => {
        gsap.fromTo(heading,
          { y: 72, rotateX: -8, transformPerspective: 900, transformOrigin: "50% 100%", opacity: 0.35 },
          { y: 0, rotateX: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: heading, start: "top 91%", end: "top 48%", scrub: 0.7 } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".project-preview, .detail-gallery figure").forEach((preview, index) => {
        gsap.fromTo(preview,
          { y: 88, scale: 0.91, rotateX: 8, rotateY: index % 2 ? -3 : 3, transformPerspective: 1100, transformOrigin: "50% 100%" },
          { y: 0, scale: 1, rotateX: 0, rotateY: 0, ease: "none", scrollTrigger: { trigger: preview, start: "top 94%", end: "top 52%", scrub: 0.8 } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".service-row").forEach((row, index) => {
        gsap.fromTo(row,
          { x: index % 2 ? 34 : -34, opacity: 0.45, rotateY: index % 2 ? -2 : 2, transformPerspective: 900 },
          { x: 0, opacity: 1, rotateY: 0, ease: "none", scrollTrigger: { trigger: row, start: "top 94%", end: "top 66%", scrub: 0.6 } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".service-detail-card").forEach((card) => {
        gsap.fromTo(Array.from(card.children),
          { y: 28, opacity: 0.35 },
          { y: 0, opacity: 1, stagger: 0.06, ease: "none", scrollTrigger: { trigger: card, start: "top 94%", end: "top 66%", scrub: 0.6 } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".about-image, .contact-form-wrap").forEach((panel) => {
        gsap.fromTo(panel,
          { y: 54, rotateY: 5, rotateX: 2, scale: 0.97, transformPerspective: 1000 },
          { y: 0, rotateY: 0, rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top 92%", end: "top 55%", scrub: 0.75 } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".detail-copy-grid > section, .service-prose > section, .detail-tech, .service-callout, .detail-image-note").forEach((panel) => {
        gsap.fromTo(panel,
          { y: 54, rotateY: 5, rotateX: 2, scale: 0.97, transformPerspective: 1000 },
          { y: 0, rotateY: 0, rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top 92%", end: "top 55%", scrub: 0.75 } },
        );
      });
    });

    return () => context.revert();
  }, [reducedMotion, pathname]);

  return null;
}
