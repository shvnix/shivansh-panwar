"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { usePathname } from "next/navigation";
export function Navbar() {
  const [scrolled, setScrolled] = useState(false), [active, setActive] = useState("home"), [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 32); const sections = siteConfig.nav.map(n => document.querySelector(n.href)).filter(Boolean) as HTMLElement[]; const current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .42).at(-1); if (current) setActive(current.id); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const sectionHref = (href: string) => pathname === "/" ? href : `/${href}`;
  return <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}><a className="wordmark" href={sectionHref("#home")} aria-label="SHVNIX home"><Image src="/app-icon.webp" alt="" aria-hidden="true" width={32} height={32} className="wordmark-icon" unoptimized />SHVNIX<span>®</span></a><nav className="nav-links" aria-label="Main navigation">{siteConfig.nav.map(item => <a key={item.href} className={pathname === "/" && active === item.href.slice(1) ? "active" : ""} href={sectionHref(item.href)}>{item.label}</a>)}</nav><a className="nav-cta" href={sectionHref("#contact")}>LET’S TALK <ArrowUpRight size={14} /></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button><AnimatePresence>{open && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }} aria-label="Mobile navigation">{siteConfig.nav.map((item, i) => <a key={item.href} href={sectionHref(item.href)} onClick={() => setOpen(false)}><span>0{i + 1}</span>{item.label}</a>)}<a href={sectionHref("#contact")} onClick={() => setOpen(false)} className="mobile-talk">LET’S TALK <ArrowUpRight size={16}/></a></motion.nav>}</AnimatePresence></header>;
}
