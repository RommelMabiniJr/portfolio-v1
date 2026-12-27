import { siteConfig } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {siteConfig.name}</span>
      <span>End of Page.</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
