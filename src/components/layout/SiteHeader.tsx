import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/" aria-label={`${siteConfig.name} — home`}>
        {/* <span className={styles.mark} aria-hidden="true">R</span> */}
          <Image
            src="/images/logo.png"
            alt="R"
            width={36}
            height={36}
            loading="eager"
          />
        <span>{siteConfig.name}</span>
      </Link>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#skills">Skills</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
