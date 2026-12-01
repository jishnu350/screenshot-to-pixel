import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JISHNU — Field System 08 | Software Developer Portfolio" },
      { name: "description", content: "Software Developer. Python & AI. Full-stack web development, data analytics, and machine learning portfolio for Jishnu." },
      { property: "og:title", content: "JISHNU — Field System 08 | Software Developer Portfolio" },
      { property: "og:description", content: "Software Developer. Python & AI. Full-stack web development, data analytics, and machine learning portfolio for Jishnu." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/home.html"
      title="Jishnu — Software Developer Portfolio"
      className="fixed inset-0 h-screen w-screen border-0"
    />
  );
}
