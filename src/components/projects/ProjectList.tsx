import type { Project } from "@/content/projects/types";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectList.module.css";

type Props = { projects: Project[] };

export function ProjectList({ projects }: Props) {
  if (projects.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIndex}>NO ENTRIES PUBLISHED</span>
        <p>Project case studies are being prepared. Check back soon.</p>
        <span className={styles.emptyNote}>New work will appear here as it is documented.</span>
      </div>
    );
  }

  return <div>{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>;
}
