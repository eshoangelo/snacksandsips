"use client";

import { useState } from "react";

const LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"];

export default function StarRating({
  value,
  onChange,
  invalid,
}: {
  value: number;
  onChange: (value: number) => void;
  invalid?: boolean;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        role="radiogroup"
        aria-label="Rating"
        aria-invalid={invalid || undefined}
        className="flex gap-1"
        onMouseLeave={() => setHover(0)}
      >
        {LABELS.map((label, i) => {
          const star = i + 1;
          return (
            <label
              key={star}
              onMouseEnter={() => setHover(star)}
              className="cursor-pointer p-1 rounded-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
            >
              <input
                type="radio"
                name="rating"
                value={star}
                checked={value === star}
                onChange={() => onChange(star)}
                className="sr-only"
                aria-label={`${star} star${star > 1 ? "s" : ""}, ${label}`}
              />
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={`w-9 h-9 transition-colors duration-200 ${
                  star <= shown ? "text-gold" : invalid ? "text-red-300" : "text-charcoal/20"
                }`}
                fill="currentColor"
              >
                <path d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96L12 2.5z" />
              </svg>
            </label>
          );
        })}
      </div>
      <p className="text-charcoal/50 text-xs tracking-wider uppercase h-4">
        {shown ? LABELS[shown - 1] : ""}
      </p>
    </div>
  );
}
