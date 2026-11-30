import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  BarChart3,
  ShoppingBag,
  Layers,
  Headphones,
  Watch,
  Laptop,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { retailProject } from "./retail-project";
import { contactEmail } from "./contact-details";
export const links = [
  { to: "/" as const, label: "Home" },
  { to: "/about" as const, label: "About" },
  { to: "/skills" as const, label: "Skills" },
  { to: "/projects" as const, label: "Projects" },
  { to: "/experience" as const, label: "Experience" },
  { to: "/contact" as const, label: "Contact" },
];
export function portfolioHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Jishnu` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Jishnu` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container-wide header-inner">
        <Link to="/" className="wordmark" aria-label="Jishnu home">
          jishnu<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="nav-link" activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Button asChild variant="outline" className="header-cta">
          <Link to="/contact">
            Let’s talk <ArrowUpRight />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="nav-link" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
export function Socials() {
  return (
    <>
      <Button asChild variant="ghost" size="icon" title="GitHub profile pending">
        <Link to="/contact" aria-label="GitHub contact details">
          <Github />
        </Link>
      </Button>
      <Button asChild variant="ghost" size="icon" title="LinkedIn profile pending">
        <Link to="/contact" aria-label="LinkedIn contact details">
          <Linkedin />
        </Link>
      </Button>
      <Button asChild variant="ghost" size="icon" title="Contact Jishnu">
        <a href={`mailto:${contactEmail}`} aria-label="Email Jishnu">
          <Mail />
        </a>
      </Button>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide footer-inner">
        <Link to="/" className="wordmark">
          jishnu<span>.</span>
        </Link>
        <p>
          Designed & Developed by Jishnu <span className="text-primary">✦</span>
        </p>
        <div className="flex items-center gap-2">
          <Socials />
        </div>
      </div>
    </footer>
  );
}
export function PageIntro({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro container-wide">
      <div className="eyebrow">
        <span className="section-number">{number}</span> THE PORTFOLIO
      </div>
      <h1>
        {title}
        <span className="text-primary">.</span>
      </h1>
      <p>{description}</p>
    </div>
  );
}
export const projects = [
  retailProject,
  {
    id: "commerce",
    title: "Forma Store",
    description:
      "Thoughtful shopping, from discovery to checkout. A modern commerce interface concept.",
    tags: ["E-commerce", "Interface design"],
    kind: "commerce",
  },
  {
    id: "tasks",
    title: "Orbit Workspace",
    description:
      "A little less friction, a lot more focus. A collaborative workspace interface concept.",
    tags: ["Productivity", "Web application"],
    kind: "tasks",
  },
];
export function ProjectArt({ kind }: { kind: string }) {
  if (kind === "retail")
    return (
      <img
        src={retailProject.imageUrl}
        alt="Indian Retail Sales Analytics report: business dashboard KPIs"
        width={1366}
        height={768}
        loading="lazy"
        className="w-full aspect-video object-contain bg-secondary"
      />
    );
  return (
    <div className={`project-art ${kind}`}>
      <div className="mock-window">
        <div className="mock-toolbar">
          <span className="mock-brand">
            {kind === "analytics" ? "◈ pulse" : kind === "commerce" ? "FORMA." : "◉ orbit"}
          </span>
          <span className="mock-dots">••• &nbsp; ○</span>
        </div>
        {kind === "analytics" ? (
          <div className="mock-body">
            <div className="mock-sidebar">
              Overview
              <br />
              Analytics
              <br />
              Reports
              <br />
              Settings
            </div>
            <div>
              <b>Overview</b>
              <div className="mock-stats">
                <span>
                  Total revenue<strong>$24,580</strong>
                </span>
                <span>
                  Visitors<strong>12,840</strong>
                </span>
                <span>
                  Growth<strong>24.8%</strong>
                </span>
              </div>
              <div className="mock-chart">
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
          </div>
        ) : kind === "commerce" ? (
          <>
            <p className="mt-4 text-sm font-display">Everyday, elevated.</p>
            <p className="mt-1 text-muted-foreground">Considered essentials. Exceptional design.</p>
            <div className="mock-products">
              <div className="mock-product">
                <Headphones />
              </div>
              <div className="mock-product">
                <Watch />
              </div>
              <div className="mock-product">
                <Laptop />
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="mt-4 text-xs">
              Product launch <span className="text-muted-foreground"> / Board</span>
            </p>
            <div className="mock-board">
              {["To do", "In progress", "Complete"].map((s, i) => (
                <div className="mock-column" key={s}>
                  {s}
                  <div className="mock-task">
                    {["Design exploration", "Build navigation", "Project planning"][i]}
                    <br />
                    <span className="text-primary">● &nbsp; Design</span>
                  </div>
                  <div className="mock-task">
                    Team check-in
                    <br />○ &nbsp; Today
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export function ProjectCards() {
  return (
    <div className="projects-grid">
      {projects.map((p) => (
        <article className="project-card" key={p.id}>
          <ProjectArt kind={p.kind} />
          <div className="project-info">
            <div className="project-top">
              <h3>{p.title}</h3>
              <span className="draft-label">
                {p.kind === "retail" ? "Data science" : "Concept"}
              </span>
            </div>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="project-links">
              <Button size="sm" variant="ghost" disabled title="Repository not yet provided">
                <Github /> GitHub pending
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link to="/projects" search={{ preview: p.id }}>
                  {p.kind === "retail" ? "View project" : "Preview"} <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
export const skillItems = [
  { name: "Streamlit", category: "Interactive data applications", icon: Layers },
  { name: "Exploratory Data Analysis", category: "Retail analytics", icon: BarChart3 },
  { name: "Machine Learning", category: "Predictive modeling", icon: Code2 },
  { name: "HTML & CSS", category: "Web foundations", icon: Code2 },
  { name: "JavaScript", category: "Programming language", icon: Code2 },
  { name: "React.js", category: "Frontend development", icon: Layers },
  { name: "Python", category: "Programming language", icon: Code2 },
  { name: "Java", category: "Programming language", icon: Code2 },
  { name: "Database Management", category: "Data & storage", icon: BarChart3 },
  { name: "Git & GitHub", category: "Version control", icon: Github },
  { name: "Software Development", category: "Engineering", icon: Laptop },
];
export { ArrowRight, ArrowUpRight, Code2, BarChart3, ShoppingBag, Layers };
