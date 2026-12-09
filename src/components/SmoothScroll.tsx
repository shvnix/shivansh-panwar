"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -72 } });
    const syncScroll = () => ScrollTrigger.update();
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", syncScroll);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.off("scroll", syncScroll); gsap.ticker.remove(update); lenis.destroy(); };
  }, [reduced]);
  return null;
}
