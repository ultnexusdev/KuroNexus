"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function FixtureRail({ children, className, anchorIndex, label }: {
  children: ReactNode;
  className: string;
  anchorIndex: number;
  label: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rail = ref.current;
    const anchor = rail?.children[anchorIndex];
    if (!rail || !anchor) return;

    rail.scrollLeft = anchor.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
  }, [anchorIndex]);

  return <ol ref={ref} className={className} tabIndex={0} aria-label={label}>{children}</ol>;
}
