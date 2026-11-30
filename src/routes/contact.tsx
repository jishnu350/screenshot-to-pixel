import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, portfolioHead } from "@/components/portfolio/shared";
import { contactEmail, createContactEmailLink } from "@/components/portfolio/contact-details";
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
            { icon: Mail, title: "Email", text: contactEmail },
            { icon: Linkedin, title: "LinkedIn", text: "Profile link coming soon" },
            { icon: Github, title: "GitHub", text: "Repository profile coming soon" },
          ].map((s) => (
            <div className="contact-line" key={s.title}>
              <s.icon size={21} />
              <div>
                <h3>{s.title}</h3>
                <p className="break-all">
                  {s.title === "Email" ? (
                    <a href={`mailto:${contactEmail}`} className="hover:text-primary">
                      {s.text}
                    </a>
                  ) : (
                    s.text
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            window.location.href = createContactEmailLink(
              String(data.get("name") ?? ""),
              String(data.get("email") ?? ""),
              String(data.get("message") ?? ""),
            );
            setStatus(
              "Complete and send your message in your email app. It has not been sent by this website.",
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
          <p className="text-xs text-muted-foreground mb-5">{contactEmail}</p>
          <Button type="submit">
            Prepare Email <ArrowUpRight />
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
