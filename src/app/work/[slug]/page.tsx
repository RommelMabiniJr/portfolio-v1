import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProjectBySlug, publishedProjects } from "@/content/projects";
import styles from "../../page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.title} — ${project.category}`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main id="top" className={styles.shell}>
      <SiteHeader />
      <article>
        <section className={styles.hero}>
          <div>
            <Link className={styles.backLink} href="/work/">← Back to projects</Link>
            <p className={styles.eyebrow}>{project.year}</p>
            <h1>{project.title}<span className={styles.period}>.</span></h1>
            <p className={styles.lead}>{project.summary}</p>
          </div>
        </section>
        <section className={styles.section}>
          <CaseStudy project={project} />
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
