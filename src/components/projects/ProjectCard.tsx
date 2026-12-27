import Link from "next/link";
import type { Project } from "@/content/projects/types";
import styles from "./ProjectCard.module.css";

type Props = { project: Project };

export function ProjectCard({ project }: Props) {
  return (
    <article className={styles.card}>
      <Link className={styles.preview} href={`/work/${project.slug}/`} aria-label={`View ${project.title}`}>
        {project.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.coverImage} alt={`${project.title} project preview`} loading="lazy" />
        ) : (
          <div className={styles.doodle} data-project={project.slug} aria-hidden="true">
            <span className={styles.previewNote}>{project.title}</span>
            <span className={styles.previewShape}>{project.number}</span>
            <span className={styles.previewCaption}>one of the projects</span>
          </div>
        )}
        <span className={styles.previewArrow} aria-hidden="true">↗</span>
      </Link>
      <div className={styles.body}>
        <div className={styles.meta}><span>{project.year}</span></div>
        <h3 className={styles.title}><Link href={`/work/${project.slug}/`}>{project.title}</Link></h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.tags} aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <Link className={styles.readLink} href={`/work/${project.slug}/`}>A little more about it <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
