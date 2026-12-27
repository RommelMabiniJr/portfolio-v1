import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectList } from "@/components/projects/ProjectList";
import { publishedProjects } from "@/content/projects";
import styles from "../page.module.css";

export default function WorkPage() {
  return (
    <main id="top" className={styles.shell}>
      <SiteHeader />
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>The project notebook</p>
          <h1>Things I&apos;ve made<span className={styles.period}>.</span></h1>
          <p className={styles.secondaryIntro}>Personal projects, experiments, and learning builds. Some are more involved than others. That is the whole point of keeping the archive.</p>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHeading}><h2>The project pile</h2><span className={styles.marginNote}>{publishedProjects.length} entries</span></div>
        <ProjectList projects={publishedProjects} />
        <p className={styles.moreProjects}><Link href="/">← Back home</Link></p>
      </section>
      <SiteFooter />
    </main>
  );
}
