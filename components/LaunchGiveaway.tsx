"use client";

import { useEffect, useMemo, useState } from "react";
import { giveawayPrizes } from "@/lib/giveaway-prizes";

const SPIN_MS = 4200;

export default function LaunchGiveaway() {
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [resultIndex, setResultIndex] = useState<number | null>(null);

  const segmentAngle = 360 / giveawayPrizes.length;

  const wheelGradient = useMemo(() => {
    const stops = giveawayPrizes.map((prize, index) => {
      const start = index * segmentAngle;
      const end = start + segmentAngle;
      return `${prize.color} ${start}deg ${end}deg`;
    });
    return `conic-gradient(from -${segmentAngle / 2}deg, ${stops.join(", ")})`;
  }, [segmentAngle]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !spinning) setOpen(false);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, spinning]);

  function closeModal() {
    if (spinning) return;
    setOpen(false);
  }

  function spinWheel() {
    if (spinning) return;

    const prizeIndex = Math.floor(Math.random() * giveawayPrizes.length);
    const spins = 5 + Math.floor(Math.random() * 3);
    const target =
      spins * 360 + (360 - prizeIndex * segmentAngle) + rotation;

    setSpinning(true);
    setResultIndex(null);
    setRotation(target);

    window.setTimeout(() => {
      setResultIndex(prizeIndex);
      setSpinning(false);
    }, SPIN_MS);
  }

  const prize = resultIndex !== null ? giveawayPrizes[resultIndex] : null;

  return (
    <>
      <div className="px-4 pt-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold tracking-wide text-white shadow-[0_4px_14px_rgba(203,10,10,0.28)] transition active:scale-[0.99]"
        >
          <span className="inline-block animate-pulse text-base leading-none">
            ★
          </span>
          Launch Day Giveaway
          <span className="inline-block animate-pulse text-base leading-none">
            ★
          </span>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center"
          role="presentation"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="giveaway-title"
            className="relative w-full max-w-md overflow-hidden rounded-[var(--radius)] bg-[var(--color-page)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 bg-[var(--color-brand)] px-4 py-3.5 text-white">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--color-gold)]">
                  LAUNCH DAY
                </p>
                <h2
                  id="giveaway-title"
                  className="font-[family-name:var(--font-display)] text-[28px] leading-tight font-medium"
                >
                  Spin & Win
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={spinning}
                aria-label="Close giveaway"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-white/15 text-xl leading-none text-white disabled:opacity-40"
              >
                ×
              </button>
            </div>

            <div className="px-4 py-5">
              <p className="mb-4 text-center text-[13px] text-[var(--color-muted)]">
                Spin the wheel for a DailyBites launch prize. Call{" "}
                <a
                  href="tel:0552412180"
                  className="font-semibold text-[var(--color-accent-deep)]"
                >
                  0552412180
                </a>{" "}
                to redeem.
              </p>

              <div className="relative mx-auto mb-5 h-[260px] w-[260px]">
                <div
                  className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1"
                  aria-hidden="true"
                >
                  <div className="h-0 w-0 border-x-[10px] border-t-[18px] border-x-transparent border-t-[var(--color-accent)] drop-shadow" />
                </div>

                <div
                  className="h-full w-full rounded-full border-[6px] border-white shadow-[0_8px_24px_rgba(41,86,44,0.2)]"
                  style={{
                    background: wheelGradient,
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning
                      ? `transform ${SPIN_MS}ms cubic-bezier(0.15, 0.85, 0.25, 1)`
                      : "none",
                  }}
                >
                  {giveawayPrizes.map((item, index) => {
                    const angle = index * segmentAngle;
                    return (
                      <div
                        key={item.id}
                        className="absolute inset-0 flex justify-center"
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <span
                          className="mt-7 max-w-[78px] text-center text-[10px] font-bold leading-tight text-white drop-shadow"
                          style={{
                            transform: `rotate(${segmentAngle / 2}deg)`,
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={spinWheel}
                  disabled={spinning}
                  className="absolute top-1/2 left-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[var(--color-accent)] text-[11px] font-bold tracking-wide text-white shadow-lg disabled:opacity-80"
                >
                  {spinning ? "…" : "SPIN"}
                </button>
              </div>

              {prize ? (
                <div className="rounded-[var(--radius)] border border-[var(--color-line)] bg-white p-4 text-center">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-accent)]">
                    YOU WON
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[26px] leading-none text-[var(--color-brand)]">
                    {prize.label}
                  </p>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                    {prize.detail}
                  </p>
                  {prize.id === "try-again" ? (
                    <button
                      type="button"
                      onClick={spinWheel}
                      className="mt-3 rounded-[var(--radius)] bg-[var(--color-brand)] px-4 py-2 text-sm font-semibold text-white"
                    >
                      Spin again
                    </button>
                  ) : (
                    <a
                      href="tel:0552412180"
                      className="mt-3 inline-flex rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white"
                    >
                      Call to claim
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-center text-[12px] text-[var(--color-muted)]">
                  Tap <strong className="text-[var(--color-ink)]">SPIN</strong>{" "}
                  to play the launch giveaway.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
