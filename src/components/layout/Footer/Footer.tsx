import Link from "next/link";
import { t, type Locale, type NavKey } from "@/lib/i18n";
import styles from "./Footer.module.css";

const navKeys: { path: string; key: NavKey }[] = [
  { path: "features", key: "features" },
  { path: "pricing", key: "pricing" },
  { path: "blog", key: "blog" },
  { path: "cases", key: "cases" },
  { path: "about", key: "about" },
  { path: "contact", key: "contact" },
];

export function Footer({ locale }: { locale: Locale }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.top}>
          <Link href={`/${locale}`} className={styles.logo} aria-label={t(locale, "home")}>
            Logo
          </Link>
          <nav className={styles.nav} aria-label="Footer navigation">
            <ul className={styles.navList}>
              {navKeys.map(({ path, key }) => (
                <li key={path}>
                  <Link href={`/${locale}/${path}`} className={styles.navLink}>
                    {t(locale, key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {currentYear} Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
