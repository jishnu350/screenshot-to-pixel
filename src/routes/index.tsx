import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, Code2, Layers, GitBranch, Terminal, Braces } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  portfolioHead,
  Socials,
  ProjectCards,
  ArrowRight,
  ArrowUpRight,
} from "@/components/portfolio/shared";
import scene from "@/assets/developer-scene.jpg";
export const Route = createFileRoute("/")({
  head: () =>
    portfolioHead(
      "Jishnu | Software Developer",
      "Meet Jishnu, a passionate software developer turning ideas into powerful digital experiences. Explore work, skills, and creative development.",
    ),
  component: Index,
});
function Index() {
  const [typed, setTyped] = useState("Software Developer");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyped("");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped("Software Developer".slice(0, i));
      if (i >= 18) clearInterval(timer);
    }, 70);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={scene}
          width={1536}
          height={1024}
          alt="Sculptural black-metal ribbon with electric-blue illuminated edges"
          fetchPriority="high"
        />
        <div className="container-wide hero-content">
          <div className="eyebrow">
            <span className="status-dot" /> IDEAS. CODE. IMPACT.
          </div>
          <p className="hero-kicker">Hey there, I’m</p>
          <h1>
            JISHNU<span className="text-primary">.</span>
          </h1>
          <div className="hero-title" aria-label="Software Developer">
            <span aria-hidden="true">{typed}</span>
            <span className="typing-caret" />
          </div>
          <p className="hero-tagline">Turning Ideas Into Powerful Digital Experiences.</p>
          <p className="hero-description">
            I bring ideas to life through thoughtful code and intuitive design.
            <br className="hidden sm:block" /> Passionate about building things that make a
            difference.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to="/projects">
                Explore My Work <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">
                Let’s Connect <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-socials">
            <Socials />
            <span className="divider" />
            <span className="text-[10px]">Always learning. Always building.</span>
          </div>
        </div>
        <div className="code-caption">
          <span>&lt;developer&gt;</span>
          <br />
          &nbsp; turning coffee into possibilities
          <br />
          <span>&lt;/developer&gt;</span>
        </div>
        <div className="container-wide hero-bottom">
          <a href="#selected-work" className="flex items-center gap-3">
            <ArrowDown size={13} /> SCROLL TO EXPLORE
          </a>
          <span>
            CRAFTED WITH PURPOSE <span className="text-primary">✦</span>
          </span>
        </div>
      </section>
      <div className="stack-band">
        <div className="container-wide stack-inner">
          <span className="stack-label">My evolving toolkit</span>
          {[
            { name: "React", icon: Layers },
            { name: "JavaScript", icon: Braces },
            { name: "Python", icon: Terminal },
            { name: "Java", icon: Code2 },
            { name: "Git & GitHub", icon: GitBranch },
          ].map((s) => (
            <Link to="/skills" key={s.name} className="stack-item">
              <s.icon />
              {s.name}
            </Link>
          ))}
          <Link to="/skills" className="text-[9px] text-muted-foreground">
            DRAFT SKILLS <ArrowUpRight size={12} className="inline" />
          </Link>
        </div>
      </div>
      <section id="selected-work" className="section container-wide">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="section-number">01 /</span> BUILT WITH INTENTION
            </div>
            <h2>
              Ideas in motion<span className="text-primary">.</span>
            </h2>
            <p className="section-subtitle text-xs">
              A glimpse of what’s possible. Concept previews, with real projects coming soon.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link to="/projects">
              Explore projects <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <ProjectCards />
      </section>
      <section className="section container-wide about-strip">
        <div>
          <div className="eyebrow">
            <span className="section-number">02 /</span> BEYOND THE CODE
          </div>
          <h2>
            A curious mind.
            <br />A builder at heart.
          </h2>
        </div>
        <div>
          <p className="about-text">
            I’m Jishnu, a software developer driven by curiosity and a love for solving problems. I
            believe great software is where thoughtful engineering meets a genuinely useful
            experience.
          </p>
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/about">
              A little more about me <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
