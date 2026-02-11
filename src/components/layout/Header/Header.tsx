import Link from "next/link";
import { t, type Locale, type NavKey } from "@/lib/i18n";
import styles from "./Header.module.css";

const navKeys: { path: string; key: NavKey }[] = [
  { path: "", key: "home" },
  { path: "features", key: "features" },
  { path: "pricing", key: "pricing" },
  { path: "blog", key: "blog" },
  { path: "cases", key: "cases" },
  { path: "about", key: "about" },
  { path: "contact", key: "contact" },
];

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <Link href={`/${locale}`} className={styles.logo} aria-label={t(locale, "home")}>
          Logo
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navKeys.map(({ path, key }) => (
              <li key={path || "home"}>
                <Link href={path ? `/${locale}/${path}` : `/${locale}`} className={styles.navLink}>
                  {t(locale, key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
