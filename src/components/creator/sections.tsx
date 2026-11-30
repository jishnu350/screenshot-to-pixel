import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AnimatedText, ContactButton, FadeIn, LiveProjectButton, Magnet } from "./primitives";

const FIG = "https://shrug-person-78902957.figma.site/_components/v2/";

export function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: "clip" }}>
      <FadeIn as="nav" delay={0} y={-20} className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {["About", "Price", "Projects", "Contact"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {l}
          </a>
        ))}
      </FadeIn>
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">
            Hi, i&apos;m jack
          </h1>
        </FadeIn>
      </div>
      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]"
      >
        <FadeIn delay={0.6} y={30}>
          <img
            src={`${FIG}d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png`}
            alt="Portrait of Jack"
            className="w-full"
          />
        </FadeIn>
      </Magnet>
      <div className="mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="relative z-20">
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

const GIFS = [
  "hero-space-voyage-preview-eECLH3Yc", "hero-codenest-preview-Cgppc2qV", "hero-vex-ventures-preview-BczMFIiw",
  "hero-stellar-ai-v2-preview-DjvxjG3C", "hero-asme-preview-B_nGDnTP", "hero-transform-data-preview-Cx5OU29N",
  "hero-vitara-preview-Cjz2QYyU", "hero-terra-preview-BFjrCr7T", "hero-skyelite-preview-DHaZIgUv",
  "hero-aethera-preview-DknSlcTa", "hero-designpro-preview-D8c5_een", "hero-stellar-ai-preview-D3HL6bw1",
  "hero-xportfolio-preview-D4A8maiC", "hero-orbit-web3-preview-BXt4OttD", "hero-nexora-preview-cx5HmUgo",
  "hero-evr-ventures-preview-DZxeVFEX", "hero-planet-orbit-preview-DWAP8Z1P", "hero-new-era-preview-CocuDUm9",
  "hero-wealth-preview-B70idl_u", "hero-luminex-preview-CxOP7ce6", "hero-celestia-preview-0yO3jXO8",
].map((n) => `https://motionsites.ai/assets/${n}.gif`);

function Row({ imgs, transform }: { imgs: string[]; transform: string }) {
  const all = [...imgs, ...imgs, ...imgs];
  return (
    <div className="flex gap-3" style={{ transform, willChange: "transform" }}>
      {all.map((src, i) => (
        <img key={i} src={src} alt="" loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />
      ))}
    </div>
  );
}

export function MarqueeSection() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section ref={ref} className="flex flex-col gap-3 overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <Row imgs={GIFS.slice(0, 11)} transform={`translateX(${offset - 200}px)`} />
      <Row imgs={GIFS.slice(11)} transform={`translateX(${-(offset - 200)}px)`} />
    </section>
  );
}

const headingSize = { fontSize: "clamp(3rem, 12vw, 160px)" };

export function AboutSection() {
  const deco = [
    { src: "ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png", cls: "w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]", delay: 0.1, x: -80 },
    { src: "ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png", cls: "w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]", delay: 0.25, x: -80 },
    { src: "ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png", cls: "w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]", delay: 0.15, x: 80 },
    { src: "ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png", cls: "w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]", delay: 0.3, x: 80 },
  ];
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10">
      {deco.map((d) => (
        <FadeIn key={d.src} delay={d.delay} x={d.x} y={0} duration={0.9} className={`absolute ${d.cls}`}>
          <img src={FIG + d.src} alt="" className="w-full" />
        </FadeIn>
      ))}
      <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={headingSize}>
            About me
          </h2>
        </FadeIn>
        <AnimatedText
          text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
          className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
        />
      </div>
      <div className="relative">
        <ContactButton />
      </div>
    </section>
  );
}

const SERVICES = [
  ["3D Modeling", "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations."],
  ["Rendering", "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life."],
  ["Motion Design", "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."],
  ["Branding", "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence."],
  ["Web Design", "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."],
];

const numSize = { fontSize: "clamp(3rem, 10vw, 140px)" };

export function ServicesSection() {
  return (
    <section id="price" className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <h2 className="mb-16 text-center font-black uppercase leading-none text-[#0C0C0C] sm:mb-20 md:mb-28" style={headingSize}>
        Services
      </h2>
      <div className="mx-auto max-w-5xl">
        {SERVICES.map(([name, desc], i) => (
          <FadeIn
            key={name}
            delay={i * 0.1}
            style={{ borderTop: i ? "1px solid rgba(12, 12, 12, 0.15)" : undefined }}
            className="flex items-center gap-6 py-8 text-[#0C0C0C] sm:gap-10 sm:py-10 md:py-12"
          >
            <span className="font-black leading-none" style={numSize}>{String(i + 1).padStart(2, "0")}</span>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium uppercase" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}>{name}</h3>
              <p className="max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}>{desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

const img = (id: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_${id}.png&w=1280&q=85`;

const PROJECTS = [
  { name: "Nextlevel Studio", cat: "Client", imgs: [img("055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db"), img("055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8"), img("055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327")] },
  { name: "Aura Brand Identity", cat: "Personal", imgs: [img("055654_911201c5-36d9-4bc6-bac7-331adfce159f"), img("055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1"), img("055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea")] },
  { name: "Solaris Digital", cat: "Client", imgs: [img("055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f"), img("060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b"), img("055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee")] },
];

const R = "rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

function ProjectCard({ p, index, total }: { p: (typeof PROJECTS)[number]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  return (
    <div ref={ref} className="h-[85vh]">
      <motion.div
        className={`sticky [--card-top:6rem] md:[--card-top:8rem] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 ${R}`}
        style={{ scale, top: `calc(var(--card-top) + ${index * 28}px)` }}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-[#D7E2EA]">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hero-heading font-black leading-none" style={numSize}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-sm font-light uppercase tracking-widest opacity-60">{p.cat}</p>
              <h3 className="font-medium uppercase" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}>{p.name}</h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>
        <div className="flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img src={p.imgs[0]} alt={`${p.name} preview 1`} loading="lazy" className={`w-full object-cover ${R}`} style={{ height: "clamp(130px, 16vw, 230px)" }} />
            <img src={p.imgs[1]} alt={`${p.name} preview 2`} loading="lazy" className={`w-full object-cover ${R}`} style={{ height: "clamp(160px, 22vw, 340px)" }} />
          </div>
          <img src={p.imgs[2]} alt={`${p.name} preview 3`} loading="lazy" className={`w-[60%] object-cover ${R}`} />
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className={`relative z-10 -mt-10 bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:px-8 md:-mt-14 md:px-10 ${R.replace(/rounded-/g, "rounded-t-")}`}>
      <h2 className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight" style={headingSize}>
        Project
      </h2>
      <div className="mx-auto max-w-6xl" id="contact">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} p={p} index={i} total={PROJECTS.length} />
        ))}
      </div>
    </section>
  );
}
