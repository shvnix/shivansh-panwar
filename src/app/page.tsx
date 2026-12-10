import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { siteConfig } from "@/data/site-config";

const siteDescription = siteConfig.organizationDescription;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: "SHVNIX",
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/app-icon.webp` },
      email: siteConfig.email,
      sameAs: [siteConfig.github, siteConfig.linkedin],
      description: siteDescription,
      knowsAbout: ["Custom software development", "Mobile app development", "Web development", "Desktop software", "API development"],
      founder: { "@id": `${siteConfig.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.personName,
      jobTitle: "Software Developer & Freelancer",
      description: siteConfig.personDescription,
      url: `${siteConfig.url}/#about`,
      sameAs: [siteConfig.github, siteConfig.linkedin],
      worksFor: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      alternateName: "SHVNIX",
      url: siteConfig.url,
      inLanguage: "en",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/#webpage`,
      url: siteConfig.url,
      name: "Shivansh Panwar | Software Developer & Freelancer",
      description: siteDescription,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: [{ "@id": `${siteConfig.url}/#person` }, { "@id": `${siteConfig.url}/#organization` }],
      mainEntity: { "@id": `${siteConfig.url}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <main><Hero /><Projects /><Services /><About /><TechStack /><Process /><Contact /></main>
  </>;
}
