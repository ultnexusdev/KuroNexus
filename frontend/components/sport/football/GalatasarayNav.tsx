"use client";

import { useEffect, useState } from "react";
import styles from "./Galatasaray.module.css";

export function GalatasarayNav({ items, label }: {
  items: { id: string; label: string }[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const current = targets.findLast((target) => target && target.getBoundingClientRect().top <= 160);
      setActive(current?.id ?? items[0]?.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav className={styles.nav} aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
