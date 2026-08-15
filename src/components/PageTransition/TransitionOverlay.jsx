"use client";

import styles from "./TransitionOverlay.module.css";

const SECTION_COLORS = {
  index: "#83b0b9",
  services: "#d35657",
  projects: "#343943",
  contact: "#2c3e50",
};

export default function TransitionOverlay({ isVisible, target, section }) {
  const backgroundColor = SECTION_COLORS[section] || SECTION_COLORS.index;

  return (
    <div
      className={`${styles.loadingBar} ${isVisible ? styles.visible : styles.hidden}`}
      style={{
        backgroundColor,

        ...(target
          ? {
              height: `${target.height}px`,
              top: `${target.top}px`,
              left: `${target.left}px`,
              "--scale": target.scale,
            }
          : {}),
      }}
    />
  );
}
