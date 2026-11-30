import { describe, it, expect } from "vitest";
import { retailProject, reportConfirmedSkills } from "@/components/portfolio/retail-project";
describe("Retail report facts", () => {
  it("uses the 3,684 transaction dataset", () => {
    expect(retailProject.metrics.transactions).toBe(3684);
  });
  it("stores 87.76% variance explained as R squared", () => {
    expect(retailProject.metrics.rSquared).toBe(0.8776);
  });
  it("preserves reported absolute error", () => {
    expect(retailProject.metrics.mae).toBe(14625.83);
  });
  it("preserves reported root mean squared error", () => {
    expect(retailProject.metrics.rmse).toBe(44465.71);
  });
  it("confirms only the report-supported added skills", () => {
    expect(reportConfirmedSkills).toEqual([
      "Streamlit",
      "Exploratory Data Analysis",
      "Machine Learning",
    ]);
  });
});
