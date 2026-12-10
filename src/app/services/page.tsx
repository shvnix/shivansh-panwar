import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata("Software Development Services", "Explore web development, mobile app development and custom software services offered by SHVNIX for ambitious businesses.", "/services");

export default function ServicesPage() {
  return <main className="detail-page"><div className="detail-container"><p className="detail-kicker">SHVNIX / SERVICES</p><h1>Software built around your work.</h1><p className="detail-lead">Shivansh Panwar | Software Developer & Freelancer. SHVNIX works with ambitious businesses to shape and build useful digital products, from responsive websites to custom software.</p><div className="service-detail-list">{services.map((service) => <Link className="service-detail-card" key={service.slug} href={`/services/${service.slug}`}><span>{service.shortTitle}</span><p>{service.description}</p><b>Explore service <ArrowUpRight size={16}/></b></Link>)}</div><section className="service-callout"><h2>Have a specific workflow or product in mind?</h2><p>Share what you are trying to improve and what constraints matter. We can use that context to discuss a sensible scope.</p><Link href="/#contact">Start a conversation <ArrowUpRight size={16}/></Link></section></div></main>;
}
