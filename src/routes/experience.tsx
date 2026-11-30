import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, BriefcaseBusiness } from "lucide-react";
import { PageIntro, portfolioHead } from "@/components/portfolio/shared";
export const Route = createFileRoute("/experience")({
  head: () =>
    portfolioHead(
      "Experience & Education",
      "Jishnu’s software development journey, education, and professional milestones.",
    ),
  component: Experience,
});
function Experience() {
  return (
    <>
      <PageIntro
        number="04 /"
        title="Learning. Building. Evolving"
        description="Every lesson and every challenge adds another chapter to the journey."
      />
      <section className="container-wide section content-grid pt-0">
        <div>
          <div className="eyebrow mb-9">
            <BriefcaseBusiness size={18} /> EXPERIENCE
          </div>
          <article className="timeline-item">
            <span className="draft-label">Details coming soon</span>
            <h3 className="mt-3">The development journey</h3>
            <p>
              Internships, professional roles, and development activities will appear here once
              Jishnu’s experience details are provided.
            </p>
          </article>
        </div>
        <div>
          <div className="eyebrow mb-9">
            <GraduationCap size={18} /> EDUCATION
          </div>
          <article className="timeline-item">
            <span className="draft-label">Details coming soon</span>
            <h3 className="mt-3">A foundation for the future</h3>
            <p>
              Academic qualifications, achievements, and verified certifications will be added here.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
