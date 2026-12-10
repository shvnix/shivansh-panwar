import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
 ["01", "CUSTOM SOFTWARE", "Custom software for the way your business works, from internal tools to complete digital platforms.", "BUSINESS SOFTWARE · CUSTOM SYSTEMS", "/services/custom-software"],
 ["02", "MOBILE APP DEVELOPMENT", "Mobile app experiences scoped around your product, users and target platforms.", "MOBILE · ANDROID · IOS", "/services/mobile-app-development"],
 ["03", "WEB DEVELOPMENT", "Responsive websites and web apps planned around your audience and business workflows.", "WEB · WEBSITES · WEB APPS", "/services/web-development"],
];

export function Services() {
 return <section className="section services" id="services"><div className="container"><SectionHeading index="02" eyebrow="CAPABILITIES" title={<>WHAT WE<br/>DO<span className="period">.</span></>} subtitle="Thoughtful craft at the intersection of design and engineering."/><div className="services-list">{services.map(([n, title, desc, tech, href]) => <Link className="service-row" key={n} href={href} aria-label={`Learn about ${title.toLowerCase()} services`}><span className="service-number">{n}</span><div className="service-title"><h3>{title}</h3><span>{tech}</span></div><p>{desc}</p><span className="service-arrow"><ArrowUpRight size={21}/></span></Link>)}</div><p className="services-more"><Link href="/services">Explore all SHVNIX services <ArrowUpRight size={14}/></Link></p></div></section>;
}
