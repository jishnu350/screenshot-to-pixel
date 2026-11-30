import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, portfolioHead } from "@/components/portfolio/shared";
export const Route = createFileRoute("/contact")({
  head: () =>
    portfolioHead(
      "Contact Jishnu",
      "Let’s build something amazing together. Connect with Jishnu about projects, collaborations, and software development opportunities.",
    ),
  component: Contact,
});
function Contact() {
  const [status, setStatus] = useState("");
  return (
    <>
      <PageIntro
        number="05 /"
        title="Let’s build something amazing together"
        description="Have an idea, an interesting challenge, or an opportunity in mind? Every great collaboration starts with a conversation."
      />
      <section className="section container-wide content-grid pt-0">
        <div>
          <div className="eyebrow">START A CONVERSATION</div>
          <h2>
            Good things begin
            <br />
            with a hello<span className="text-primary">.</span>
          </h2>
          {[
            { icon: Mail, title: "Email", text: "Email address coming soon" },
            { icon: Linkedin, title: "LinkedIn", text: "Profile link coming soon" },
            { icon: Github, title: "GitHub", text: "Repository profile coming soon" },
          ].map((s) => (
            <div className="contact-line" key={s.title}>
              <s.icon size={21} />
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStatus(
              "Your message has not been sent. Jishnu’s contact email is still being added.",
            );
          }}
        >
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              placeholder="What should I call you?"
              autoComplete="name"
              required
              maxLength={100}
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me what you have in mind…"
              required
              maxLength={5000}
            />
          </div>
          <p className="text-xs text-muted-foreground mb-5">
            Message delivery is pending contact details.
          </p>
          <Button type="submit">
            Send Message <ArrowUpRight />
          </Button>
          {status && (
            <p role="status" className="text-warm text-xs mt-5 leading-6">
              {status}
            </p>
          )}
        </form>
      </section>
    </>
  );
}
