import type { Project } from "@/content/projects/types";
import styles from "./CaseStudy.module.css";

type Props = { project: Project };

const linkLabels = { demo: "Live demo", repository: "Repository", backendRepository: "Backend repository" } as const;

export function CaseStudy({ project }: Props) {
  const detailRows: [string, string | undefined][] = [
    ["The starting point", project.caseStudy?.context],
    ["What I wanted to figure out", project.caseStudy?.problem],
    ["How I approached it", project.caseStudy?.decisions],
    ["What I worked on", project.caseStudy?.implementation],
    ["Where it landed", project.caseStudy?.outcome],
    ["What I'd tackle next", project.caseStudy?.reflections],
  ];
  const details = detailRows.filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <div className={styles.page}>
      {project.coverImage && (
        <figure className={styles.cover}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.coverImage} alt={`${project.title} main project screenshot`} />
        </figure>
      )}
      <div className={styles.overview}>
        <div className={styles.overviewCard}>
          <span className={styles.noteLabel}>At a glance</span>
          <dl>
            <div>
              <dt>Type</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>When / where</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.overviewCard}>
          <span className={styles.noteLabel}>Tools used</span>
          <ul className={styles.techList}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </div>
        {project.links && (
          <div className={styles.overviewCard}>
            <span className={styles.noteLabel}>Links</span>
            <div className={styles.links}>
              {Object.entries(linkLabels).map(([key, label]) => {
                const url = project.links?.[key as keyof typeof linkLabels];
                const displayLabel = key === "repository" && project.links?.backendRepository ? "Frontend repository" : label;
                return url ? <a key={key} href={url} target="_blank" rel="noreferrer">{displayLabel} <span aria-hidden="true">↗</span></a> : null;
              })}
            </div>
          </div>
        )}
      </div>

      {project.screenshots?.length ? (
        <section className={styles.gallery} aria-label={`${project.title} screenshots`}>
          {project.screenshots.map((shot) => (
            <figure key={shot.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={shot.alt} loading="lazy" />
              {shot.caption && <figcaption>{shot.caption}</figcaption>}
            </figure>
          ))}
        </section>
      ) : null}

      {details.length > 0 && (
        <section className={styles.story}>
          <div className={styles.storyHeading}>
            <span className={styles.noteLabel}>A few notes from the build</span>
            <h2>The story so far</h2>
          </div>
          {details.map(([heading, content], index) => (
            <article className={styles.storyItem} key={heading}>
              <span className={styles.storyNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{heading}</h3><p>{content}</p></div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
