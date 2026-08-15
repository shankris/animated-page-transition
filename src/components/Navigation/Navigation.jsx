"use client";

import { usePathname, useRouter } from "next/navigation";

import styles from "./Navigation.module.css";

import TransitionOverlay from "../PageTransition/TransitionOverlay";
import { useTransition } from "../PageTransition/TransitionContext";

export default function Navigation() {
  const { isTransitioning, transitionTarget, transitionSection, navigate } = useTransition();

  const pathname = usePathname();

  const handleNavigation = (event, href) => {
    event.preventDefault();

    if (isTransitioning) {
      return;
    }

    const target = event.currentTarget;
    const section = target.dataset.menu;

    const rect = target.getBoundingClientRect();

    const barHeight = rect.height;
    const barTop = rect.top;
    const barLeft = rect.right;

    const windowHeight = window.innerHeight;

    const maxOffset = barTop + barHeight / 2 > windowHeight / 2 ? barTop : windowHeight - barTop - barHeight;

    const scale = (2 * maxOffset + barHeight) / barHeight + 0.001;

    console.log("TRANSITION:", {
      href,
      section,
      barHeight,
      barTop,
      scale,
    });

    navigate({
      href,
      section,
      target: {
        height: barHeight,
        top: barTop,
        left: barLeft,
        scale,
      },
    });
  };

  const isSelected = (path) => {
    if (path === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(path);
  };

  return (
    <nav className={styles.navigation}>
      <ul>
        <li>
          <a
            href='/'
            onClick={(event) => handleNavigation(event, "/")}
            className={`${styles.link} ${isSelected("/") ? styles.selected : ""}`}
            data-menu='index'
          >
            <svg
              className={styles.icon}
              xmlns='http://www.w3.org/2000/svg'
              xmlnsXlink='http://www.w3.org/1999/xlink'
              x='0px'
              y='0px'
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
            >
              <g transform='translate(0, 0)'>
                <polygon
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  points='12,2 3,10 3,23 9,23 9,16 15,16 15,23 21,23 21,10'
                  strokeLinejoin='miter'
                />
              </g>
            </svg>
            Intro
          </a>
        </li>

        <li>
          <a
            href='/services'
            onClick={(event) => handleNavigation(event, "/services")}
            className={`${styles.link} ${isSelected("/services") ? styles.selected : ""}`}
            data-menu='services'
          >
            <svg
              className={styles.icon}
              xmlns='http://www.w3.org/2000/svg'
              xmlnsXlink='http://www.w3.org/1999/xlink'
              x='0px'
              y='0px'
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
            >
              <g transform='translate(0, 0)'>
                <polyline
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  points='16,7 16,2 8,2 8,7'
                  strokeLinejoin='miter'
                />

                <rect
                  x='1'
                  y='7'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='22'
                  height='15'
                  strokeLinejoin='miter'
                />

                <line
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  x1='5'
                  y1='7'
                  x2='5'
                  y2='22'
                  strokeLinejoin='miter'
                />

                <line
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  x1='19'
                  y1='7'
                  x2='19'
                  y2='22'
                  strokeLinejoin='miter'
                />
              </g>
            </svg>
            Services
          </a>
        </li>

        <li>
          <a
            href='/projects'
            onClick={(event) => handleNavigation(event, "/projects")}
            className={`${styles.link} ${isSelected("/projects") ? styles.selected : ""}`}
            data-menu='projects'
          >
            <svg
              className={styles.icon}
              xmlns='http://www.w3.org/2000/svg'
              xmlnsXlink='http://www.w3.org/1999/xlink'
              x='0px'
              y='0px'
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
            >
              <g transform='translate(0, 0)'>
                <rect
                  x='1'
                  y='1'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='22'
                  height='22'
                  strokeLinejoin='miter'
                />

                <rect
                  x='5'
                  y='5'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='5'
                  height='5'
                  strokeLinejoin='miter'
                />

                <rect
                  x='14'
                  y='5'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='5'
                  height='5'
                  strokeLinejoin='miter'
                />

                <rect
                  x='5'
                  y='14'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='5'
                  height='5'
                  strokeLinejoin='miter'
                />

                <rect
                  x='14'
                  y='14'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='5'
                  height='5'
                  strokeLinejoin='miter'
                />
              </g>
            </svg>
            Projects
          </a>
        </li>

        <li>
          <a
            href='/contact'
            onClick={(event) => handleNavigation(event, "/contact")}
            className={`${styles.link} ${isSelected("/contact") ? styles.selected : ""}`}
            data-menu='contact'
          >
            <svg
              className={styles.icon}
              xmlns='http://www.w3.org/2000/svg'
              xmlnsXlink='http://www.w3.org/1999/xlink'
              x='0px'
              y='0px'
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
            >
              <g transform='translate(0, 0)'>
                <polyline
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  points='19,7 12,14 5,7'
                  strokeLinejoin='miter'
                />

                <rect
                  x='1'
                  y='3'
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  width='22'
                  height='18'
                  strokeLinejoin='miter'
                />

                <line
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  x1='7'
                  y1='15'
                  x2='5'
                  y2='17'
                  strokeLinejoin='miter'
                />

                <line
                  fill='none'
                  stroke='#4a5261'
                  strokeWidth='2'
                  strokeLinecap='square'
                  strokeMiterlimit='10'
                  x1='17'
                  y1='15'
                  x2='19'
                  y2='17'
                  strokeLinejoin='miter'
                />
              </g>
            </svg>
            Contact
          </a>
        </li>
      </ul>
      <TransitionOverlay
        isVisible={isTransitioning}
        target={transitionTarget}
        section={transitionSection}
      />
    </nav>
  );
}
