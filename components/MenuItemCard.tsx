"use client";

import Image from "next/image";
import { useState } from "react";
import type { MenuItem } from "@/lib/menu-data";
import OrderDialog from "./OrderDialog";

type MenuItemCardProps = {
  item: MenuItem;
  sectionName: string;
};

function formatPrice(amount: number) {
  return amount.toFixed(2);
}

export default function MenuItemCard({ item, sectionName }: MenuItemCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const itemLabel = `${sectionName} - ${item.name} (GHS ${formatPrice(item.price)})`;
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

        <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[var(--radius)] bg-[var(--color-page)]">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              className={
                item.imageFit === "contain" ? "bg-white object-contain p-1" : "object-cover"
              }
              sizes="72px"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              role="img"
              aria-label={item.imageAlt}
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 3h10l-1.2 17.1a1 1 0 0 1-1 .9H9.2a1 1 0 0 1-1-.9L7 3Z"
                  stroke="#29562c"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M7.4 8h9.2" stroke="#29562c" strokeWidth="1.6" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="mx-4 border-t border-[var(--color-line)]" />

      <div className="flex items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex min-w-0 items-baseline gap-1.5">
          <p className="text-[18px] font-bold text-[var(--color-accent)]">
            GHS {formatPrice(item.price)}
          </p>
          <p className="text-[13px] font-medium text-[var(--color-muted)] line-through">
            GHS {formatPrice(item.oldPrice)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOrdering(true)}
          className="inline-flex shrink-0 items-center rounded-[var(--radius)] bg-[var(--color-accent)] px-2.5 py-1.5 text-[11px] font-semibold leading-none text-white"
        >
          Place Order
        </button>
      </div>

      {ordering && (
        <OrderDialog itemLabel={itemLabel} onClose={() => setOrdering(false)} />
      )}
    </article>
  );
}
