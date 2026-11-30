import { createFileRoute } from "@tanstack/react-router";
import { retailProject } from "@/components/portfolio/retail-project";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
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
      "Explore Jishnu’s Indian Retail Sales Analytics project: retail insights, Streamlit predictions, and machine learning evaluation.",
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
        description="From retail transactions to actionable insights. Explore my featured analytics project alongside interface concepts."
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
        <DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{project?.title}</DialogTitle>
            <DialogDescription>
              {project?.kind === "retail"
                ? "Data science & machine learning · Streamlit dashboard · Project report"
                : "Interface concept · not a live application or verified portfolio project."}
            </DialogDescription>
          </DialogHeader>
          {project && (
            <>
              <ProjectArt kind={project.kind} />
              <p className="text-sm text-muted-foreground leading-7">{project.description}</p>
              {project.kind === "retail" && (
                <>
                  <dl className="grid grid-cols-2 gap-5 border-y border-border py-5">
                    <div>
                      <dt className="text-xs text-muted-foreground">Transactions analyzed</dt>
                      <dd className="text-2xl font-display mt-2">3,684</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Test-set R²</dt>
                      <dd className="text-2xl font-display mt-2">0.8776</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Mean absolute error</dt>
                      <dd className="mt-2">₹14,625.83</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Root mean squared error</dt>
                      <dd className="mt-2">₹44,465.71</dd>
                    </div>
                  </dl>
                  <h3 className="font-display text-lg">From exploration to prediction</h3>
                  <p className="text-sm text-muted-foreground leading-7">
                    Cleaned retail transaction records, explored seasonal trends and category
                    performance, and built an interactive Streamlit interface for order-revenue
                    predictions. Electronics leads category revenue; Net Banking and EMI are the
                    leading payment preferences.
                  </p>
                  <p className="text-xs text-muted-foreground leading-6">
                    The report’s 87.76% metric represents variance explained (R²) on a chronological
                    test set—not classification accuracy. Dataset-wide metrics and dashboard-period
                    metrics cover different scopes.
                  </p>
                  <img
                    src={retailProject.modelImageUrl}
                    alt="Model evaluation report: 87.76% variance explained, MAE and RMSE"
                    width={1366}
                    height={768}
                    loading="lazy"
                    className="w-full rounded-md"
                  />
                  <Button asChild>
                    <a
                      href={retailProject.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download="Indian-Retail-Sales-Analytics.pdf"
                    >
                      <FileDown />
                      Open PDF report
                    </a>
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    GitHub repository and live demo links have not been provided.
                  </p>
                </>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
