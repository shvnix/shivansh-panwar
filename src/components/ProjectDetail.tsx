import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

const details: Record<string, { overview: string; problem: string; features: string[]; implementation: string; images: { src: string; alt: string }[] }> = {
  clove: {
    overview: "CLOVE is a local-first music application presented as a serverless listening experience. The portfolio project record identifies Android, Flutter, Kotlin, Dart and SQLite; the public repository describes a Flutter Android app and provides an APK download.",
    problem: "CLOVE focuses on giving listeners a music app that is designed to run locally, without depending on a hosted service for its core listening experience.",
    features: ["Android app built with Flutter", "Local-first, serverless product direction", "APK distribution documented in the project repository"],
    implementation: "The project listing records Android, Flutter, Kotlin, Dart and SQLite. The public README confirms Flutter, Dart and Android, and documents Flutter-based local development and APK builds. The listing and README do not describe deeper storage or playback internals, so those details are intentionally not inferred here.",
    images: [{ src: "/clove1.webp", alt: "CLOVE home screen with recently played music and library shortcuts" }, { src: "/clove2.webp", alt: "CLOVE account menu with user manual and app information" }, { src: "/clove3.webp", alt: "CLOVE now-playing screen with album art and playback controls" }],
  },
  "innovative-billing": {
    overview: "Innovative Billing is described in the portfolio as a billing and inventory system connected to a mobile app that helps people discover nearby available medicines.",
    problem: "The project addresses two related needs: handling billing and inventory, and making nearby medicine availability discoverable through a mobile app.",
    features: ["Billing and invoice workflows", "Inventory management", "A connected mobile medicine-discovery experience"],
    implementation: "The portfolio project record lists PHP and REST API alongside billing and invoice technologies. The linked repository was not available for source inspection while this page was prepared, so no framework, data model, API design, deployment, or integration behavior is claimed beyond those published project details.",
    images: [],
  },
  focusly: {
    overview: "Focusly is a task-management product built around organizing work and supporting focused sessions. The project listing describes priority tracking and Pomodoro sessions.",
    problem: "Focusly brings task planning and timed focus sessions into one productivity experience, so a user can keep their tasks and work intervals together.",
    features: ["Task management with priority tracking", "Pomodoro, short-break and long-break timer modes", "Responsive interface described in the project README"],
    implementation: "The project record lists Flask, Python, Firebase and Tailwind CSS. Its public README describes Flask with Jinja templates, Firebase Authentication and Firestore, including task records and session handling. This summary is based on the repository’s published documentation and does not imply that its hosted demo is currently available.",
    images: [{ src: "/focusly.webp", alt: "Focusly dashboard showing tasks grouped by priority and activity statistics" }],
  },
  "rubiks-cube-solver": {
    overview: "The Rubik’s Cube Solver is presented as a puzzle-solving experience with a visual interface for scanning cube faces.",
    problem: "Entering a cube state by hand can be cumbersome. The project explores a visual scanning interface as part of a cube-solving flow.",
    features: ["Visual interface for scanning cube faces", "Rubik’s Cube solving experience", "Project details and source are linked on GitHub"],
    implementation: "The portfolio record lists scanning and solver as project topics, but does not specify the scanning method, solving algorithm, language, frameworks, or architecture. Those implementation details are left open here rather than inferred from the screenshot.",
    images: [{ src: "/cube.webp", alt: "Cube-scanning interface showing a camera view, captured face colors and scan progress" }],
  },
};

export function ProjectDetail({ project }: { project: Project }) {
  const detail = details[project.slug];
  return <main className="detail-page project-detail"><div className="detail-container">
    <Link className="detail-back" href="/#work"><ArrowLeft size={15}/> Selected work</Link>
    <p className="detail-kicker">{project.category}</p>
    <h1>{project.title === "RUBIK’S CUBE SOLVER" ? "Rubik’s Cube Solver" : project.title}</h1>
    <p className="detail-lead">{project.description}</p>
    <div className="detail-actions"><a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/>View source on GitHub <ArrowUpRight size={15}/></a></div>
    {detail.images.length > 0 ? <div className={`detail-gallery detail-gallery-${project.slug}`}>{detail.images.map((image) => <figure key={image.src}><Image src={image.src} alt={image.alt} width={project.slug === "focusly" ? 1919 : project.slug === "rubiks-cube-solver" ? 1248 : 600} height={project.slug === "focusly" ? 964 : project.slug === "rubiks-cube-solver" ? 934 : 1200} sizes="(max-width: 700px) 100vw, 900px" priority={image === detail.images[0]} /><figcaption>{image.alt}</figcaption></figure>)}</div> : <p className="detail-image-note">A project screenshot is not included in the published portfolio assets.</p>}
    <div className="detail-copy-grid"><section><h2>Overview</h2><p>{detail.overview}</p></section><section><h2>Problem being explored</h2><p>{detail.problem}</p></section><section><h2>Features</h2><ul>{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section><section><h2>Architecture and implementation</h2><p>{detail.implementation}</p></section></div>
    <section className="detail-tech"><h2>Technologies and topics</h2><ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></section>
    <div className="detail-next"><Link href="/#work"><ArrowLeft size={15}/>More selected work</Link><Link href="/services">Explore services<ArrowUpRight size={15}/></Link></div>
  </div></main>;
}
