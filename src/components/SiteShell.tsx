"use client";
import { useEffect, useState } from "react";
import { Navbar } from "./layout/Navbar";
import { Footer } from "./layout/Footer";
import { LoadingScreen } from "./layout/LoadingScreen";
import { SmoothScroll } from "./SmoothScroll";
import { ScrollExperience } from "./ScrollExperience";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const id = requestAnimationFrame(() => setLoading(false)); return () => cancelAnimationFrame(id); }, []);
  return <><LoadingScreen visible={loading} /><SmoothScroll /><ScrollExperience /><Navbar />{children}<Footer /></>;
}
