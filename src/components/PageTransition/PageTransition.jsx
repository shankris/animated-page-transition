"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { useTransition } from "./TransitionContext";

import styles from "./PageTransition.module.css";

const PAGE_COLORS = {
  "/": "#83b0b9",
  "/services": "#d35657",
  "/projects": "#343943",
  "/contact": "#2c3e50",
};

function getPageColor(pathname) {
  if (pathname.startsWith("/services")) {
    return PAGE_COLORS["/services"];
  }

  if (pathname.startsWith("/projects")) {
    return PAGE_COLORS["/projects"];
  }

  if (pathname.startsWith("/contact")) {
    return PAGE_COLORS["/contact"];
  }

  return PAGE_COLORS["/"];
}

export default function PageTransition({ children }) {
  const pathname = usePathname();

  const { isTransitioning, pageEntering } = useTransition();

  /*
   * Keep track of the page we were on
   * before the route changes.
   */

  const previousPathname = useRef(pathname);

  /*
   * This is the colour that should remain
   * behind the incoming page.
   */

  const [transitionBackground, setTransitionBackground] = useState(getPageColor(pathname));

  /*
   * ------------------------------------------------------------
   * Capture outgoing page colour
   * ------------------------------------------------------------
   */

  useEffect(() => {
    if (isTransitioning) {
      /*
       * Capture the page we are leaving.
       */

      setTransitionBackground(getPageColor(previousPathname.current));
    }
  }, [isTransitioning]);

  /*
   * ------------------------------------------------------------
   * Remember the current pathname
   * ------------------------------------------------------------
   */

  useEffect(() => {
    previousPathname.current = pathname;
  }, [pathname]);

  /*
   * ------------------------------------------------------------
   * Hide scrolling during transition
   * ------------------------------------------------------------
   */

  useEffect(() => {
    if (isTransitioning) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      document.body.classList.add("transition-active");
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";

      document.body.classList.remove("transition-active");
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";

      document.body.classList.remove("transition-active");
    };
  }, [isTransitioning]);

  return (
    <div className={styles.container}>
      <div
        className={`${styles.background} ${isTransitioning ? styles.backgroundVisible : ""}`}
        style={{
          backgroundColor: transitionBackground,
        }}
      />

      <div
        key={pathname}
        className={`${styles.page} ${pageEntering ? styles.pageEntering : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
