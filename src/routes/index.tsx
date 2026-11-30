import { createFileRoute } from "@tanstack/react-router";
import {
  AboutSection,
  HeroSection,
  MarqueeSection,
  ProjectsSection,
  ServicesSection,
} from "@/components/creator/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jack -- 3D Creator" },
      { name: "description", content: "a 3d creator driven by crafting striking and unforgettable projects" },
      { property: "og:title", content: "Jack -- 3D Creator" },
      { property: "og:description", content: "a 3d creator driven by crafting striking and unforgettable projects" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="creator-page" style={{ overflowX: "clip" }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}
