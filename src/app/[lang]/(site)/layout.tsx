import styles from "./layout.module.css";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main id="main-content" className={styles.main} tabIndex={-1}>{children}</main>;
}
