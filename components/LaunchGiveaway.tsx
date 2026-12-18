"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { giveawayPrizes } from "@/lib/giveaway-prizes";

// Ghana is on GMT all year, so 7:30 PM local is 19:30 UTC.
const GIVEAWAY_OPENS_AT = Date.parse("2026-12-18T19:30:00Z");
const GIVEAWAY_OPENS_LABEL = "7:30 PM";
const SPIN_MS = 4200;
const CLAIM_WINDOW_MS = 3 * 60 * 1000;
// Shipped to the browser, so anyone who inspects the page source can find it.
const COUNTER_CODE = "DB2026";

const STORAGE_KEY = "dailybites-giveaway";
const LOCK_COOKIE = "db_giveaway_played";
const LOCK_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

type Ticket = {
  number: string;
  expiresAt: number;
};

type SavedGiveaway = {
  prizeId: string;
  ticket: Ticket;
  claimed: boolean;
};

function hasLockCookie() {
  return document.cookie
    .split("; ")
    .some((entry) => entry.startsWith(`${LOCK_COOKIE}=`));
}

function loadSavedGiveaway(): SavedGiveaway | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as SavedGiveaway;
    const known = giveawayPrizes.some((prize) => prize.id === saved.prizeId);
    return known && saved.ticket ? saved : null;
  } catch {
    return null;
  }
}

function saveGiveaway(saved: SavedGiveaway) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  document.cookie = `${LOCK_COOKIE}=1; max-age=${LOCK_COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
}

type InitialState = {
  saved: SavedGiveaway | null;
  locked: boolean;
  now: number;
};

function readInitialState(): InitialState {
  if (typeof window === "undefined") return { saved: null, locked: false, now: 0 };
  const saved = loadSavedGiveaway();
  return { saved, locked: Boolean(saved) || hasLockCookie(), now: Date.now() };
}

function formatCountdown(ms: number) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function formatTimeLeft(ms: number) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value: number) => value.toString().padStart(2, "0");
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${minutes}:${pad(seconds)}`;
}

function subscribeClock(onTick: () => void) {
  const timer = window.setInterval(onTick, 1000);
  return () => window.clearInterval(timer);
}

function getClock() {
  return Math.floor(Date.now() / 1000) * 1000;
}

// The server can't know the visitor's time, so it always renders the "not open yet" state.
function getServerClock() {
  return 0;
}

export default function LaunchGiveaway() {
  const segmentAngle = 360 / giveawayPrizes.length;
  const [initial] = useState(readInitialState);
  const savedIndex = initial.saved
    ? giveawayPrizes.findIndex((prize) => prize.id === initial.saved?.prizeId)
    : null;

  const clock = useSyncExternalStore(subscribeClock, getClock, getServerClock);
  const giveawayOpen = clock >= GIVEAWAY_OPENS_AT;

  const [open, setOpen] = useState(false);
  const [waitOpen, setWaitOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(
    savedIndex !== null ? 360 - savedIndex * segmentAngle : 0,
  );
  const [resultIndex, setResultIndex] = useState<number | null>(savedIndex);
  const [ticket, setTicket] = useState<Ticket | null>(initial.saved?.ticket ?? null);
  const [locked, setLocked] = useState(initial.locked);
  const [now, setNow] = useState(initial.now);
  const [claimed, setClaimed] = useState(initial.saved?.claimed ?? false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState("");

  const remainingMs = ticket ? Math.max(0, ticket.expiresAt - now) : 0;
  const expired = Boolean(ticket) && !claimed && remainingMs === 0;

  useEffect(() => {
    if (!ticket || claimed) return;

    const timer = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= ticket.expiresAt) window.clearInterval(timer);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [ticket, claimed]);

  function verifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (expired) return;

    if (codeInput.trim().toUpperCase() === COUNTER_CODE) {
      setClaimed(true);
      setCodeError("");
      if (ticket && resultIndex !== null) {
        saveGiveaway({
          prizeId: giveawayPrizes[resultIndex].id,
          ticket,
          claimed: true,
        });
      }
    } else {
      setCodeError("Wrong code. Please ask the counter for the code.");
    }
  }

  const wheelGradient = useMemo(() => {
    const stops = giveawayPrizes.map((prize, index) => {
      const start = index * segmentAngle;
      const end = start + segmentAngle;
      return `${prize.color} ${start}deg ${end}deg`;
    });
    return `conic-gradient(from -${segmentAngle / 2}deg, ${stops.join(", ")})`;
  }, [segmentAngle]);

  useEffect(() => {
    if (!open && !waitOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setWaitOpen(false);
      if (!spinning) setOpen(false);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, waitOpen, spinning]);

  function openGiveaway() {
    if (giveawayOpen) {
      setWaitOpen(false);
      setOpen(true);
    } else {
      setWaitOpen(true);
    }
  }

  function closeModal() {
    if (spinning) return;
    setOpen(false);
  }

  function spinWheel() {
    if (Date.now() < GIVEAWAY_OPENS_AT) return;
    if (spinning || ticket || locked || hasLockCookie() || loadSavedGiveaway()) {
      setLocked(true);
      return;
    }

    const prizeIndex = Math.floor(Math.random() * giveawayPrizes.length);
    const spins = 5 + Math.floor(Math.random() * 3);
    const target =
      spins * 360 + (360 - prizeIndex * segmentAngle) + rotation;
    const wonAt = Date.now() + SPIN_MS;
    const newTicket: Ticket = {
      number: `DB-${Math.floor(1000 + Math.random() * 9000)}`,
      expiresAt: wonAt + CLAIM_WINDOW_MS,
    };

    // Saved before the wheel stops, so reloading mid-spin can't re-roll the prize.
    saveGiveaway({
      prizeId: giveawayPrizes[prizeIndex].id,
      ticket: newTicket,
      claimed: false,
    });
    setLocked(true);

    setSpinning(true);
    setResultIndex(null);
    setRotation(target);

    window.setTimeout(() => {
      setResultIndex(prizeIndex);
      setSpinning(false);
      setNow(Date.now());
      setTicket(newTicket);
    }, SPIN_MS);
  }

  const prize = resultIndex !== null ? giveawayPrizes[resultIndex] : null;

  return (
    <>
      <div className="px-4 pt-2 md:px-8">
        {giveawayOpen ? (
          <button
            type="button"
            onClick={openGiveaway}
            className="flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold tracking-wide lg:py-3.5 lg:text-[17px] text-white shadow-[0_4px_14px_rgba(203,10,10,0.28)] transition active:scale-[0.99]"
          >
            <span className="inline-block animate-pulse text-base leading-none">
              ★
            </span>
            Launch Day Giveaway
            <span className="inline-block animate-pulse text-base leading-none">
              ★
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={openGiveaway}
            aria-disabled="true"
            className="flex w-full items-center justify-center gap-2 rounded-[var(--radius)] border border-dashed border-[var(--color-accent)]/50 bg-[var(--color-accent)]/45 px-4 py-2.5 text-sm font-bold tracking-wide lg:py-3.5 lg:text-[17px] text-white/90"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            Giveaway opens at {GIVEAWAY_OPENS_LABEL}
          </button>
        )}
      </div>

      {waitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center"
          role="presentation"
          onClick={() => setWaitOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="giveaway-wait-title"
            className="relative w-full max-w-md overflow-hidden rounded-[var(--radius)] bg-[var(--color-page)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 bg-[var(--color-brand)] px-4 py-3.5 text-white">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--color-gold)]">
                  LAUNCH DAY
                </p>
                <h2
                  id="giveaway-wait-title"
                  className="font-[family-name:var(--font-display)] text-[28px] leading-tight font-medium"
                >
                  {giveawayOpen ? "We're live!" : "Almost time!"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setWaitOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-white/15 text-xl leading-none text-white"
              >
                ×
              </button>
            </div>

            <div className="px-4 py-6 text-center">
              {giveawayOpen ? (
                <>
                  <p className="text-[14px] leading-6 text-[var(--color-ink)]">
                    The DailyBites Launch Day Giveaway is now open. Spin the
                    wheel and win a prize!
                  </p>
                  <button
                    type="button"
                    onClick={openGiveaway}
                    className="mt-5 w-full rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-3 text-sm font-bold tracking-wide text-white"
                  >
                    Spin now
                  </button>
                </>
              ) : (
                <>
                  <p className="text-[14px] leading-6 text-[var(--color-ink)]">
                    The DailyBites Launch Day Giveaway opens today at{" "}
                    <strong>{GIVEAWAY_OPENS_LABEL}</strong>. Come back then to
                    spin the wheel and win free food, drinks, discounts and
                    more!
                  </p>
                  {clock > 0 && (
                    <>
                      <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-[var(--color-muted)]">
                        STARTS IN
                      </p>
                      <p
                        className="mt-1 font-sans text-[38px] leading-none font-extrabold tabular-nums text-[var(--color-accent)]"
                        aria-live="polite"
                      >
                        {formatTimeLeft(GIVEAWAY_OPENS_AT - clock)}
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setWaitOpen(false)}
                    className="mt-5 w-full rounded-[var(--radius)] bg-[var(--color-brand)] px-4 py-3 text-sm font-bold tracking-wide text-white"
                  >
                    Got it, browse the menu
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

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
                Spin once for a DailyBites launch prize. You&apos;ll have 3
                minutes to show your ticket at the counter.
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
                        <span className="mt-5 max-w-[56px] text-center text-[8.5px] font-bold leading-tight text-white drop-shadow">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={spinWheel}
                  disabled={spinning || Boolean(ticket) || locked}
                  className="absolute top-1/2 left-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[var(--color-accent)] text-[11px] font-bold tracking-wide text-white shadow-lg disabled:opacity-80"
                >
                  {spinning ? "…" : "SPIN"}
                </button>
              </div>

              {prize && ticket ? (
                <div className="rounded-[var(--radius)] border border-[var(--color-line)] bg-white p-4 text-center">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-accent)]">
                    {claimed ? "CONGRATULATIONS" : "YOU WON"}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[26px] leading-none text-[var(--color-brand)]">
                    {prize.label}
                  </p>
                  <p className="mt-2 text-[12px] font-semibold tracking-wide text-[var(--color-ink)]">
                    Ticket {ticket.number}
                  </p>

                  {claimed ? (
                    <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                      Your giveaway is confirmed. {prize.detail}
                    </p>
                  ) : expired ? (
                    <p className="mt-2 text-[13px] leading-5 font-medium text-[var(--color-accent)]">
                      This ticket has expired. Please speak to the counter for help.
                    </p>
                  ) : (
                    <>
                      <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                        Show this ticket at the counter before the timer runs out.
                      </p>
                      <p
                        className="mt-2 font-sans text-[34px] leading-none font-extrabold tabular-nums text-[var(--color-accent)]"
                        aria-live="polite"
                      >
                        {formatCountdown(remainingMs)}
                      </p>

                      <form onSubmit={verifyCode} className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={codeInput}
                          onChange={(event) => {
                            setCodeInput(event.target.value);
                            if (codeError) setCodeError("");
                          }}
                          placeholder="Counter code"
                          aria-label="Counter code"
                          autoCapitalize="characters"
                          autoComplete="off"
                          className="min-w-0 flex-1 rounded-[var(--radius)] border border-[var(--color-line)] bg-white px-3 py-2 text-[14px] font-semibold tracking-widest text-[var(--color-ink)] uppercase outline-none focus:border-[var(--color-brand)]"
                        />
                        <button
                          type="submit"
                          className="shrink-0 rounded-[var(--radius)] bg-[var(--color-brand)] px-4 py-2 text-sm font-semibold text-white"
                        >
                          Verify
                        </button>
                      </form>
                      {codeError && (
                        <p className="mt-1.5 text-[12px] font-medium text-[var(--color-accent)]">
                          {codeError}
                        </p>
                      )}
                    </>
                  )}
                </div>
              ) : locked && !spinning ? (
                <p className="rounded-[var(--radius)] border border-[var(--color-line)] bg-white p-3 text-center text-[13px] leading-5 font-medium text-[var(--color-ink)]">
                  You&apos;ve already played the launch giveaway on this device.
                  Thanks for celebrating with DailyBites!
                </p>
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
