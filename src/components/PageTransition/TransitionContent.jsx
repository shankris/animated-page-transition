"use client";

import styles from "./PageTransition.module.css";

export default function TransitionContent({ children }) {
  return <div className={styles.page}>{children}</div>;
}
