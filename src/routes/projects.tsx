import { createFileRoute } from "@tanstack/react-router";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  PageIntro,
  portfolioHead,
  ProjectCards,
  ProjectArt,
  projects,
} from "@/components/portfolio/shared";
export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>): { preview?: string } =>
    typeof search["preview"] === "string" ? { preview: search["preview"] } : {},
  head: () =>
    portfolioHead(
      "Projects & Concepts",
      "Explore application concepts and Jishnu’s upcoming software development projects.",
    ),
  component: Projects,
});
function Projects() {
  const { preview } = Route.useSearch();
  const navigate = Route.useNavigate();
  const project = projects.find((p) => p.id === preview);
  return (
    <>
      <PageIntro
        number="03 /"
        title="From an idea to an experience"
        description="Thoughtful interfaces. Real-world possibilities. A collection of concepts while my project showcase takes shape."
      />
      <section className="section container-wide pt-0">
        <ProjectCards />
      </section>
      <Dialog
        open={Boolean(project)}
        onOpenChange={(open) => {
          if (!open) void navigate({ search: {} });
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{project?.title}</DialogTitle>
            <DialogDescription>
              Interface concept · not a live application or verified portfolio project.
            </DialogDescription>
          </DialogHeader>
          {project && (
            <>
              <ProjectArt kind={project.kind} />
              <p className="text-sm text-muted-foreground leading-7">{project.description}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
