import report from "@/assets/retail-report.asset.json";
import dashboard from "@/assets/retail-dashboard.asset.json";
import model from "@/assets/retail-model.asset.json";

export const retailProject = {
  id: "analytics",
  title: "Indian Retail Sales Analytics",
  description:
    "Exploratory retail analysis and a Streamlit prediction dashboard: uncovering revenue drivers, customer payment preferences, and sales patterns across 3,684 transactions.",
  tags: ["Streamlit", "Data Analysis", "Machine Learning"],
  kind: "retail",
  reportUrl: report.url,
  imageUrl: dashboard.url,
  modelImageUrl: model.url,
  metrics: { transactions: 3684, rSquared: 0.8776, mae: 14625.83, rmse: 44465.71 },
};
export const reportConfirmedSkills = ["Streamlit", "Exploratory Data Analysis", "Machine Learning"];
