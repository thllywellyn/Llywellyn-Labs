"use client";

import { useEffect } from "react";

export default function HomeEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        }),
      { threshold: 0.08 },
    );

    document.querySelectorAll(".service-card,.process-grid>div").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
