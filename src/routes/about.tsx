import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRound, Lightbulb, Code2, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, portfolioHead, ArrowUpRight } from "@/components/portfolio/shared";
export const Route = createFileRoute("/about")({
  head: () =>
    portfolioHead(
      "About Jishnu",
      "Get to know Jishnu: a curious software developer passionate about coding, problem-solving, and learning new technologies.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        number="01 /"
        title="The person behind the code"
        description="Curiosity is where it starts. Building something meaningful is where it leads."
      />
      <section className="container-wide section content-grid">
        <div className="portrait-placeholder">
          <UserRound />
          <span className="text-xs">Jishnu’s portrait · coming soon</span>
        </div>
        <div>
          <div className="eyebrow">HELLO, I’M JISHNU</div>
          <h2>
            A developer.
            <br />
            An everyday problem solver.
          </h2>
          <p className="about-text mt-6">
            I’m a passionate software developer with an interest in coding, problem-solving, and
            bringing ideas to life. I enjoy exploring new technologies and finding thoughtful ways
            to make applications more useful, efficient, and intuitive.
          </p>
          <p className="about-text mt-4">
            For me, development is a continuous journey of learning, experimenting, and refining.
            Every challenge is a chance to understand something new—and build something better.
          </p>
          <Button asChild className="mt-7">
            <Link to="/contact">
              Let’s get acquainted <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="container-wide section skill-grid">
        {[
          {
            title: "Think deeply",
            text: "Start with the problem, not just the solution.",
            icon: Lightbulb,
          },
          { title: "Build thoughtfully", text: "Clear code. Purposeful experiences.", icon: Code2 },
          { title: "Keep growing", text: "Stay curious. Learn something every day.", icon: Sprout },
        ].map((v) => (
          <article className="skill-item" key={v.title}>
            <v.icon />
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
