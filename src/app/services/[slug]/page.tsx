import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { createPageMetadata } from "@/app/seo";

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return createPageMetadata(`${service.title} Services`, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return <main className="detail-page"><div className="detail-container"><Link className="detail-back" href="/services"><ArrowLeft size={15}/> All services</Link><p className="detail-kicker">SHVNIX / SERVICES</p><h1>{service.title}</h1><p className="detail-lead">{service.intro}</p><div className="service-prose">{service.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}</div><section className="service-callout"><h2>Discuss your project</h2><p>Tell Shivansh about your goals, audience and constraints, and get in touch to explore whether this service is a fit.</p><Link href="/#contact">Start a conversation <ArrowUpRight size={16}/></Link></section></div></main>;
}
