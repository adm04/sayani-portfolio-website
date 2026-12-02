import type { Metadata } from "next";
import { WorksPage } from "@/components/sites/sayani/WorksPage";

export const metadata: Metadata = {
  title: "Works — Sayani Ghosh",
  description: "E-commerce listings, social campaigns, logos, print and illustration by Sayani Ghosh.",
};

export default function Works() {
  return <WorksPage />;
}
