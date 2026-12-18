"use client";

import { useEffect, useState } from "react";

const locations = [
  {
    id: "loc-1",
    label: "Loc 1",
    address: "Debiso Kan Royal Filling station",
  },
  {
    id: "loc-2",
    label: "Loc 2",
    address: "Joint Debiso behind yawmatwa station",
  },
  {
    id: "loc-3",
    label: "Loc 3",
    address: "Essam london bride",
  },
];

export default function MenuHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="flex items-center justify-between px-4 pt-4 pb-2 md:px-8 md:pt-6 md:pb-4">
        <button
          type="button"
          aria-label="Open about us menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-white shadow-sm lg:h-12 lg:w-12"
        >
          <svg
            className="lg:h-[17px] lg:w-[22px]"
            width="18"
            height="14"
            viewBox="0 0 18 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 1h16M1 7h16M1 13h10"
              stroke="#29562c"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="text-center">
          <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.22em] text-[var(--color-brand)] md:text-[15px] lg:text-[20px]">
            DAILYBITES Restaurant
          </p>
        </div>

        <a
          href="tel:0552412180"
          aria-label="Call us to order"
          className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius)] bg-white px-2.5 shadow-sm lg:h-12 lg:gap-2 lg:px-4"
        >
          <svg
            className="lg:h-5 lg:w-5"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6.6 3.8c.4-.8 1.4-1.1 2.1-.6l2 1.3c.7.5.9 1.4.5 2.1l-.9 1.5c-.2.4-.2.8 0 1.2 1 1.9 2.6 3.5 4.5 4.5.4.2.8.2 1.2 0l1.5-.9c.7-.4 1.6-.2 2.1.5l1.3 2c.5.7.2 1.7-.6 2.1l-1.7.9c-.7.4-1.5.4-2.2.1-3.6-1.5-6.5-4.4-8-8-.3-.7-.3-1.5.1-2.2l.9-1.7Z"
              stroke="#29562c"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[12px] font-semibold text-[var(--color-brand)] md:text-[13px] lg:text-[15px]">
            Call us
            <span className="hidden md:inline"> · 0552412180</span>
          </span>
        </a>
      </header>

      {open && (
        <div className="fixed inset-0 z-50" role="presentation">
          <button
            type="button"
            aria-label="Close sidebar"
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-sidebar-title"
            className="absolute top-0 left-0 flex h-full w-[82%] max-w-[300px] flex-col bg-[var(--color-page)] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[var(--color-brand)] px-4 py-4 text-white">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--color-gold)]">
                  DAILYBITES
                </p>
                <h2
                  id="about-sidebar-title"
                  className="font-sans text-[18px] font-extrabold tracking-tight"
                >
                  About Us
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-white/15 text-lg leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <p className="text-[13px] leading-5 text-[var(--color-muted)]">
                DailyBites serves fresh local favourites — fried rice, jollof,
                pizza, burgers, and more. Order by phone and pick up from any of
                our spots below.
              </p>

              <a
                href="tel:0552412180"
                className="mt-3 inline-flex rounded-[var(--radius)] bg-[var(--color-accent)] px-3 py-1.5 text-[12px] font-semibold text-white"
              >
                Call 0552412180
              </a>

              <div className="mt-6">
                <h3 className="mb-3 font-sans text-[14px] font-extrabold tracking-tight text-[var(--color-ink)]">
                  Our Locations
                </h3>

                <ul className="flex flex-col gap-2.5">
                  {locations.map((location) => (
                    <li
                      key={location.id}
                      className="rounded-[var(--radius)] border border-[var(--color-line)] bg-white px-3 py-2.5"
                    >
                      <p className="text-[11px] font-bold tracking-wide text-[var(--color-accent-deep)]">
                        {location.label}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-snug font-medium text-[var(--color-ink)]">
                        {location.address}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
