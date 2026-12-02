import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coverOf, projectBySlug, projects } from "@/components/sites/sayani/data";
import { ProjectPage } from "@/components/sites/sayani/ProjectPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Sayani Ghosh`,
    description: project.excerpt,
    openGraph: { images: [coverOf(project).src] },
  };
}

export default async function Work({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  return <ProjectPage project={project} />;
}
