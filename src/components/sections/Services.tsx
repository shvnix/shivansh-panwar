import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const services = [
 ["01", "CUSTOM SOFTWARE", "Custom software for the way your business works, from internal tools to complete digital platforms.", "BUSINESS SOFTWARE · CUSTOM SYSTEMS"],
 ["02", "MOBILE APPS & APK BUILDS", "Android and iOS apps, cross-platform mobile experiences and Android APK builds.", "ANDROID · IOS · FLUTTER · APK"],
 ["03", "WEB APPS & WEBSITES", "Responsive websites, web apps, e-commerce stores, portals and dashboards.", "WEB · E-COMMERCE · DASHBOARDS"],
 ["04", "DESKTOP, BACKEND & APIs", "Desktop applications, backend services, APIs, integrations and workflow automation.", "DESKTOP · BACKEND · APIS"],
];
export function Services() { return <section className="section services" id="services"><div className="container"><SectionHeading index="02" eyebrow="CAPABILITIES" title={<>WHAT WE<br/>DO<span className="period">.</span></>} subtitle="Thoughtful craft at the intersection of design and engineering."/><div className="services-list">{services.map(([n, title, desc, tech]) => <a className="service-row" key={n} href="#contact" aria-label={`Discuss ${title.toLowerCase()} services`}><span className="service-number">{n}</span><div className="service-title"><h3>{title}</h3><span>{tech}</span></div><p>{desc}</p><span className="service-arrow"><ArrowUpRight size={21}/></span></a>)}</div></div></section>; }
