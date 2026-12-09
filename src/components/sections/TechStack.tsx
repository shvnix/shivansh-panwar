"use client";

import Image from "next/image";

const tools: { name: string; logo?: string; color?: string; src?: string }[] = [
  { name: "Flutter", logo: "flutter" },
  { name: "Dart", logo: "dart" },
  { name: "JavaScript", logo: "javascript" },
  { name: "TypeScript", logo: "typescript" },
  { name: "React", logo: "react" },
  { name: "Next.js", logo: "nextdotjs", color: "FFFFFF" },
  { name: "Node.js", logo: "nodedotjs" },
  { name: "Python", logo: "python" },
  { name: "SQL" },
  { name: "SQLite", logo: "sqlite" },
  { name: "Three.js", logo: "threedotjs", color: "FFFFFF" },
  { name: "Git", logo: "git" },
  { name: "Linux", logo: "linux" },
  { name: "Docker", logo: "docker" },
  { name: "Kubernetes", logo: "kubernetes" },
  { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Firebase", logo: "firebase" },
  { name: "VS Code", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
];

export function TechStack() {
  return <section className="section tech-stack" id="stack">
    <div className="container">
      <div className="section-kicker"><span>04</span><span>TOOLS OF THE TRADE</span></div>
      <div className="tech-heading">
        <h2>BUILT WITH<br/>CURIOSITY<span className="period">.</span></h2>
        <p>Our toolkit is always evolving. These are some of the tools we use to bring ideas to life.</p>
      </div>
      <div className="tech-orbit" aria-label="Technology constellation">
        {tools.map((tool, index) => <span key={tool.name} className={`tech-pill tech-${index + 1}`}>
          <span className={`tech-logo tech-logo-${index + 1}`} aria-hidden="true">
            {tool.src || tool.logo ? <Image src={tool.src ?? `https://cdn.simpleicons.org/${tool.logo}${tool.color ? `/${tool.color}` : ""}`} alt="" width={16} height={16} unoptimized /> : <svg viewBox="0 0 24 24"><path d="M3 6.5C3 4.84 7.03 3.5 12 3.5s9 1.34 9 3-4.03 3-9 3-9-1.34-9-3Z"/><path d="M3 6.5v11c0 1.66 4.03 3 9 3s9-1.34 9-3v-11M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>}
          </span>{tool.name}
        </span>)}
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit-center"><Image src="/app-icon.webp" alt="SHVNIX logo" width={64} height={64} className="tech-center-logo" unoptimized /></div>
        <svg className="orbit-lines" viewBox="0 0 900 430" preserveAspectRatio="none"><path d="M105 104 230 182 340 85 450 215 565 95 700 165 810 80M100 320 230 250 370 340 490 260 635 345 780 275"/></svg>
      </div>
      <div className="stack-note"><span>ALWAYS LEARNING. ALWAYS BUILDING.</span><span>18 TECHNOLOGIES / ∞ POSSIBILITIES</span></div>
    </div>
  </section>;
}
