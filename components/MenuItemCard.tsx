"use client";

import Image from "next/image";
import { useState } from "react";
import type { MenuItem } from "@/lib/menu-data";

type MenuItemCardProps = {
  item: MenuItem;
};

function formatPrice(amount: number) {
  return amount.toFixed(2);
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const [expanded, setExpanded] = useState(false);
  const needsTruncate = item.description.length > 72;
  const shortText = needsTruncate
    ? `${item.description.slice(0, 72).trimEnd()}…`
    : item.description;

  return (
    <article className="overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_2px_12px_rgba(41,86,44,0.08)]">
      <div className="flex gap-3 p-4 pb-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-bold tracking-tight text-[var(--color-ink)]">
            {item.name}
          </h3>
          <p className="mt-1.5 text-[13px] leading-5 text-[var(--color-muted)]">
            {expanded || !needsTruncate ? item.description : shortText}{" "}
            {needsTruncate && (
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="inline font-medium text-[var(--color-accent-deep)]"
              >
                {expanded ? "Show Less" : "Read More >"}
              </button>
            )}
          </p>
        </div>

        <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[var(--radius)]">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            className="object-cover"
            sizes="72px"
          />
        </div>
      </div>

      <div className="mx-4 border-t border-[var(--color-line)]" />

      <div className="flex items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex min-w-0 items-baseline gap-1.5">
          <p className="text-[15px] font-bold text-[var(--color-accent)]">
            GHS {formatPrice(item.price)}
          </p>
          <p className="text-[11px] font-medium text-[var(--color-muted)] line-through">
            GHS {formatPrice(item.oldPrice)}
          </p>
        </div>

        <button
          type="button"
          className="inline-flex shrink-0 items-center rounded-[var(--radius)] bg-[var(--color-accent)] px-2.5 py-1.5 text-[11px] font-semibold leading-none text-white"
        >
          Place Order
        </button>
      </div>
    </article>
  );
}
