import type { Project } from "../schema";

export const produceOrderingSystem: Project = {
  slug: "produce-ordering-system",
  title: "Produce ordering system",
  stack: "Flutter, Firebase",
  summary:
    "Two Flutter apps that share one live database. Customers order vegetables by weight. The shop sees each order the moment it arrives and accepts or rejects it.",
  technologies: ["Flutter", "Dart", "Firebase Auth", "Realtime Database", "Cloud Storage"],
  repositories: [
    { label: "Customer app repo", url: "https://github.com/Areesha1801/dropshippingApp" },
    { label: "Shop app repo", url: "https://github.com/Areesha1801/admindropshippingapp" },
  ],
};
