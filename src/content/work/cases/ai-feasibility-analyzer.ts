import type { WorkCase } from "../case-page";

// A prototype on synthetic data, with no screenshots: the page is text only, and it
// shows no accuracy figures, because the label is a rule on one of the inputs.
export const aiFeasibilityAnalyzer = {
  slug: "ai-feasibility-analyzer",
  featured: false,
  meta: {
    title: "AI Feasibility Analyzer: a SHAP prototype",
    description:
      "A prototype that scores 11 business signals with gradient boosting and shows, with SHAP, what drove each verdict. scikit-learn, Flask, synthetic data.",
  },
  title: "AI Integration Feasibility Analyzer: should this business adopt AI yet, and why",
  client: "AI Integration Feasibility Analyzer",
  clientNote: "An applied-ML prototype built solo by our co-founder",
  industry: "AI adoption",
  location: "India",
  services: ["AI agents & automation"],
  platform: "Machine-learning model behind a Flask web form",
  stack: ["Python", "pandas", "NumPy", "scikit-learn", "SHAP", "Flask", "joblib", "matplotlib", "seaborn", "Google Colab"],
  year: "November 2024",
  status: "prototype",
  statusNote: "Trained on a synthetic dataset of 1,000 businesses, so its verdicts are not advice for real ones.",
  liveLink: { label: "Code on GitHub", href: "https://github.com/shujaurrahman/ai-integration-feasibility" },
  summary:
    "A prototype built around one question: would AI help this business at its current stage? It takes 11 signals about the business, among them its type, data availability, revenue, workforce skill, integration cost and potential improvement, and returns a yes or no with the reasons behind it.",
  problem: "Should this business invest in AI yet, and which of its numbers decide that?",
  approach: [
    {
      label: "Prepare",
      title: "Encode and scale",
      body: "Categories are label-encoded and numbers standardised, then saved with joblib so the app reuses exactly the same steps.",
      signOff: "Saved with joblib for the app",
    },
    {
      label: "Model",
      title: "Gradient boosting",
      body: "A scikit-learn gradient-boosting classifier, checked on an 80/20 hold-out with a confusion matrix and an ROC curve.",
      signOff: "Checked on a 20% hold-out",
    },
    {
      label: "Explain",
      title: "Show the reasons",
      body: "SHAP values show how far each signal pushed a verdict, and a Flask form returns the verdict from its /predict route.",
      signOff: "Each verdict shows its SHAP reasons",
    },
  ],
  whatWeBuilt: [
    { icon: "chart", title: "The model", body: "A gradient-boosting classifier over 11 business signals" },
    { icon: "eye", title: "Explained verdicts", body: "SHAP explanations for every verdict" },
    { icon: "database", title: "Ready to serve", body: "Encoding and scaling saved with joblib for serving" },
    { icon: "browser", title: "A simple form", body: "A Flask form that returns the verdict" },
  ],
  // The label is a fixed rule on one input (potential improvement > 0.3), so hold-out scores
  // would only show the model relearning that rule. No accuracy figure is claimed.
  outcomes: [],
  card: { fact: "Every verdict comes with the signals that drove it", image: null },
  media: { cover: null, gallery: [] },
  attribution: "Built solo by our co-founder Shuja Ur Rahman in November 2024: the data, the model and the Flask app.",
} as const satisfies WorkCase;
