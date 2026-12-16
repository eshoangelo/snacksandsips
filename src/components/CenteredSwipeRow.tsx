"use client";

import { useEffect, useRef } from "react";

/**
 * Sideways swipe row that opens on its middle item, so the items on either
 * side peek in. Only matters while the row scrolls (phones); on larger
 * screens where everything fits, nothing moves.
 */
export default function CenteredSwipeRow({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const middle = row.children[Math.floor(row.children.length / 2)];
    if (!(middle instanceof HTMLElement)) return;
    row.scrollLeft = middle.offsetLeft - (row.clientWidth - middle.offsetWidth) / 2;
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {children}
    </div>
  );
}
