"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import { usePathname, useRouter } from "next/navigation";

const TransitionContext = createContext(null);

export function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pageEntering, setPageEntering] = useState(false);

  const [transitionTarget, setTransitionTarget] = useState(null);
  const [transitionSection, setTransitionSection] = useState(null);

  const [navigationType, setNavigationType] = useState(null);

  const previousPathname = useRef(pathname);

  /*
   * ------------------------------------------------------------
   * Detect a pathname change
   * ------------------------------------------------------------
   */

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;

    if (navigationType === "push") {
      /*
       * The new page has arrived.
       *
       * Keep the transition background visible while
       * the new page slides in from the left.
       */

      setPageEntering(true);

      setTimeout(() => {
        setPageEntering(false);
        setIsTransitioning(false);
        setNavigationType(null);
      }, 600);
    }
  }, [pathname, navigationType]);

  /*
   * ------------------------------------------------------------
   * Find the navigation item for a pathname
   * ------------------------------------------------------------
   */

  const getNavigationTarget = (path) => {
    let section = "index";

    if (path.startsWith("/services")) {
      section = "services";
    } else if (path.startsWith("/projects")) {
      section = "projects";
    } else if (path.startsWith("/contact")) {
      section = "contact";
    }

    const navigationItem = document.querySelector(`[data-menu="${section}"]`);

    if (!navigationItem) {
      return null;
    }

    const rect = navigationItem.getBoundingClientRect();

    const barHeight = rect.height;
    const barTop = rect.top;
    const barLeft = rect.right;

    const windowHeight = window.innerHeight;

    const maxOffset = barTop + barHeight / 2 > windowHeight / 2 ? barTop : windowHeight - barTop - barHeight;

    const scale = (2 * maxOffset + barHeight) / barHeight + 0.001;

    return {
      section,

      target: {
        height: barHeight,
        top: barTop,
        left: barLeft,
        scale,
      },
    };
  };

  /*
   * ------------------------------------------------------------
   * Browser Back / Forward
   * ------------------------------------------------------------
   */

  useEffect(() => {
    const handlePopState = () => {
      if (isTransitioning) {
        return;
      }

      const target = getNavigationTarget(window.location.pathname);

      if (!target) {
        return;
      }

      setTransitionTarget(target.target);
      setTransitionSection(target.section);

      setNavigationType("pop");

      setIsTransitioning(true);

      /*
       * History navigation has already changed the pathname.
       *
       * For now let the complete transition run.
       */

      setTimeout(() => {
        setIsTransitioning(false);
        setNavigationType(null);
      }, 1200);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isTransitioning]);

  /*
   * ------------------------------------------------------------
   * Normal menu navigation
   * ------------------------------------------------------------
   */

  const navigate = ({ href, target, section }) => {
    if (isTransitioning) {
      return;
    }

    setTransitionTarget(target);
    setTransitionSection(section);

    setNavigationType("push");

    setIsTransitioning(true);

    /*
     * Allow the indicator to expand before changing pages.
     */

    setTimeout(() => {
      router.push(href);
    }, 600);
  };

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning,
        pageEntering,
        transitionTarget,
        transitionSection,
        navigate,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  return useContext(TransitionContext);
}
