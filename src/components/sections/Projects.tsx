"use client";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const cloveScreens = [
 { src: "/clove1.webp", alt: "CLOVE home screen with recently played music and library shortcuts" },
 { src: "/clove2.webp", alt: "CLOVE account menu with user manual and app information" },
 { src: "/clove3.webp", alt: "CLOVE now-playing screen with album art and playback controls" },
];

function ClovePhone() {
 const [activeScreen, setActiveScreen] = useState(0);
 const reducedMotion = useReducedMotion();
 useEffect(() => {
  if (reducedMotion) return;
  const timer = window.setInterval(() => setActiveScreen((current) => (current + 1) % cloveScreens.length), 3200);
  return () => window.clearInterval(timer);
 }, [reducedMotion]);
 return <div className="phone-showcase"><div className="mockup phone"><AnimatePresence mode="wait"><motion.div key={cloveScreens[activeScreen].src} className="phone-screen-frame" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.32, ease: "easeInOut" }}><Image className="phone-screen" src={cloveScreens[activeScreen].src} alt={cloveScreens[activeScreen].alt} fill sizes="160px" /></motion.div></AnimatePresence></div><div className="phone-pagination" role="group" aria-label="Choose a CLOVE screenshot">{cloveScreens.map((screen, index) => <button key={screen.src} type="button" onClick={() => setActiveScreen(index)} aria-label={`Show screenshot ${index + 1} of ${cloveScreens.length}`} aria-pressed={activeScreen === index}><span/></button>)}</div></div>;
}

function Preview({ style }: { style: string }) {
 if (style === "clove") return <ClovePhone />;
 if (style === "billing") return <div className="mockup billing-dashboard"><div className="billing-head"><span>BUSINESS / BILLING</span><i>•••</i></div><div className="billing-title"><div><small>WORKSPACE</small><b>Billing overview</b></div><span>＋ NEW INVOICE</span></div><div className="billing-stats"><div><small>INVOICES</small><b>—</b><span>View all invoices</span></div><div><small>PAYMENTS</small><b>—</b><span>View activity</span></div><div><small>CLIENTS</small><b>—</b><span>Manage clients</span></div></div><div className="billing-lower"><div className="billing-chart"><div><b>Recent activity</b><span>LAST 30 DAYS</span></div><svg viewBox="0 0 340 90" preserveAspectRatio="none"><path d="M0 68 C28 64 32 40 61 49 S96 66 121 39 S165 52 188 32 S226 54 252 27 S297 43 340 13"/><path className="billing-chart-fill" d="M0 68 C28 64 32 40 61 49 S96 66 121 39 S165 52 188 32 S226 54 252 27 S297 43 340 13 V90 H0Z"/></svg></div><div className="billing-activity"><b>INVOICE STATUS</b><span><i/>Draft</span><span><i/>Sent</span><span><i/>Paid</span></div></div></div>;
 if (style === "focusly") return <div className="mockup focusly-preview"><Image className="focusly-screenshot" src="/focusly.webp" alt="Focusly smart task manager dashboard" width={1919} height={964} /></div>;
 if (style === "cube") return <div className="mockup cube-preview"><Image className="cube-screenshot" src="/cube.webp" alt="Rubik’s Cube scanning interface" width={1248} height={934} /></div>;
 return <div className="mockup browser"><div className="browser-bar"><i/><i/><i/><span>shvnix.studio / experiment-04</span></div><div className="browser-art"><div className="browser-ring ring-one"/><div className="browser-ring ring-two"/><div className="browser-orb"/><b>FORM / 001</b><small>SPACE FOR<br/>A NEW IDEA</small></div></div>;
}
export function Projects() { return <section className="section projects" id="work"><div className="container"><SectionHeading index="01" eyebrow="SELECTED WORK" title={<>A FEW THINGS<br/>BROUGHT TO LIFE<span className="period">.</span></>} subtitle="A selection of explorations in product, interface and code."/><div className="project-grid">{projects.map((p, i) => <article className={`project-card project-${i + 1}`} key={p.id}><div className={`project-preview preview-${p.style}`}><div className="project-preview-top"><span>SHVNIX® / {p.id}</span><span className="preview-arrow"><ArrowUpRight size={16}/></span></div><Preview style={p.style}/><a className="project-preview-link" href={`/projects/${p.slug}`} aria-label={`Read the ${p.title} project case study`} /></div><div className="project-info"><div><span className="project-category">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="project-actions"><a href={`/projects/${p.slug}`}>VIEW CASE STUDY <ArrowUpRight size={14}/></a><a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} GitHub`}><Github size={17}/></a></div></div></article>)}</div><div className="section-bottom"><span>PROJECTS & EXPLORATIONS</span><span>01 — 04</span></div></div></section>; }
