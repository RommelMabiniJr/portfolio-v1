import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectList } from "@/components/projects/ProjectList";
import { featuredProjects, publishedProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import styles from "./page.module.css";

const capabilities = [
  { title: "Frontend", items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS" },
  { title: "Backend & APIs", items: "Express.js, Laravel" },
  { title: "Databases", items: "MySQL, SQL, PostgreSQL" },
  { title: "Tools & workflow", items: "Git, GitHub, Gitlab, Jest, Grafana k6, Jira" },
];

export default function HomePage() {
  return (
    <main id="top" className={styles.shell}>
      <SiteHeader />

      <section className={styles.hero} aria-labelledby="intro-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Notes from my corner of the internet</p>
          <h1 id="intro-title">Hi, I&apos;m Rommel<span className={styles.period}>.</span></h1>
          <p className={styles.lead}>{siteConfig.description}</p>
          <p className={styles.secondaryIntro}>Usually figuring something out. Occasionally breaking it first. Then getting it to work.</p>
          <div className={styles.socialLinks}>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={`mailto:${siteConfig.email}`}>Email <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className={styles.heroPortrait}>
          <span className={styles.portraitTape} aria-hidden="true" />
          <Image
            src="/images/rommel-portrait.webp"
            alt="Hand-drawn cartoon portrait of Rommel wearing glasses"
            width={928}
            height={1152}
            priority
            sizes="(max-width: 680px) 190px, 300px"
          />
          <figcaption className={styles.drawingNote}>artist&apos;s impression. more or less.</figcaption>
        </figure>
        <span className={styles.tape} aria-hidden="true" />
      </section>

      <section className={styles.section} id="about" aria-labelledby="about-title">
        <div className={styles.sectionHeading}><h2 id="about-title">The person behind the commits</h2><span className={styles.marginNote}>the short version</span></div>
        <div className={styles.prose}>
          <p>I&apos;m a software developer based in the Philippines. I started out through a full-stack development internship, then worked in software testing before moving into frontend development responsibilities.</p>
          <p>Working across those roles has made me interested in more than just the interface. I enjoy understanding how a feature connects to APIs, data, and the logic behind it—and making the whole thing feel considered.</p>
        </div>
      </section>

      <section className={styles.section} id="work" aria-labelledby="work-title">
        <div className={styles.sectionHeading}>
          <h2 id="work-title">Things I&apos;ve built</h2>
          <Link href="/work/">See all projects <span aria-hidden="true">↗</span></Link>
        </div>
        <p className={styles.sectionIntro}>A mix of personal projects, experiments, and things I built to see if I could. KasambahayKo is the big one; the rest are smaller builds and learning projects.</p>
        <ProjectList projects={featuredProjects} />
        <p className={styles.moreProjects}>A few more live in <Link href="/work/">the project notebook</Link> ({publishedProjects.length - featuredProjects.length} more).</p>
      </section>

      <section className={styles.section} id="experience" aria-labelledby="experience-title">
        <div className={styles.sectionHeading}><h2 id="experience-title">The work history</h2></div>
        <div className={styles.experienceList}>
          <article className={styles.experienceItem}>
            <p className={styles.date}>Jan 2026 — Present</p>
            <div><h3>Frontend Developer<span>· Virtual Staffing Solutions</span></h3><p className={styles.experienceText}>Working on frontend features and application maintenance, integrating APIs, improving component structure and UI, and collaborating with backend developers and designers. I also contribute to database-side work when a feature needs it.</p></div>
          </article>
          <article className={styles.experienceItem}>
            <p className={styles.date}>Sep 2024 — Dec 2025</p>
            <div><h3>Software Tester<span>· Virtual Staffing Solutions</span></h3><p className={styles.experienceText}>Focused on manual functional testing and investigating application behavior. Used SQL queries and JavaScript scripts to validate business rules, data accuracy, and integrity, alongside stress testing for selected modules.</p></div>
          </article>
          <article className={styles.experienceItem}>
            <p className={styles.date}>Mar 2024 — Jun 2024</p>
            <div><h3>Full-stack Developer Intern <span>· Intechsive</span></h3><p className={styles.experienceText}>Gained early hands-on experience contributing to frontend and backend web development as an intern.</p></div>
          </article>
        </div>
      </section>

      <section className={styles.section} id="skills" aria-labelledby="skills-title">
        <div className={styles.sectionHeading}><h2 id="skills-title">Tools of the trade</h2></div>
        <p className={styles.sectionIntro}>A practical mix of technologies I&apos;ve used in projects and professional work.</p>
        <div className={styles.skillsList}>
          {capabilities.map((item) => <div className={styles.skillRow} key={item.title}><h3>{item.title}</h3><p>{item.items}</p></div>)}
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.contact}`}
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className={styles.contactCopy}>
          <p className={styles.eyebrow}>End of notebook</p>
          <h2 id="contact-title">That&apos;s pretty much it.</h2>
          <p>
            If you made it this far, thanks for having a look. Got a question or an
            idea worth building? My inbox is open.
          </p>
          <a
            className={styles.emailLink}
            href={`mailto:${siteConfig.email}`}
          >
            Drop me a note <span aria-hidden="true">↗</span>
          </a>
        </div>

        <figure className={styles.contactIllustration}>
          <Image
            src="/images/end-of-notebook.webp"
            alt="Hand-drawn illustration of a person holding a warm cup of coffee"
            width={1024}
            height={1024}
            sizes="(max-width: 680px) 180px, 280px"
          />
        </figure>
      </section>
      <SiteFooter />
    </main>
  );
}
