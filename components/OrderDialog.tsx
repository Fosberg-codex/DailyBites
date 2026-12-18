"use client";

import { useEffect, useRef, useState } from "react";

const WHATSAPP_NUMBER = "233552412180";
const LOCATION_STORAGE_KEY = "dailybites-delivery-location";
const PHONE_STORAGE_KEY = "dailybites-call-line";

type OrderDialogProps = {
  itemLabel: string;
  onClose: () => void;
};

export default function OrderDialog({ itemLabel, onClose }: OrderDialogProps) {
  const [location, setLocation] = useState(() =>
    typeof window === "undefined"
      ? ""
      : (window.localStorage.getItem(LOCATION_STORAGE_KEY) ?? ""),
  );
  const [phone, setPhone] = useState(() =>
    typeof window === "undefined"
      ? ""
      : (window.localStorage.getItem(PHONE_STORAGE_KEY) ?? ""),
  );
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = location.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");

    const locationMessage = trimmed ? "" : "Please enter your delivery location.";
    const phoneMessage = !trimmedPhone
      ? "Please enter your call line."
      : phoneDigits.length < 9
        ? "Please enter a valid phone number."
        : "";

    setError(locationMessage);
    setPhoneError(phoneMessage);
    if (locationMessage || phoneMessage) return;

    window.localStorage.setItem(LOCATION_STORAGE_KEY, trimmed);
    window.localStorage.setItem(PHONE_STORAGE_KEY, trimmedPhone);

    const message = `Hello DailyBites, I want ${itemLabel}. I am at ${trimmed} and my call line is ${trimmedPhone}.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        className="w-full max-w-md overflow-hidden rounded-[var(--radius)] bg-[var(--color-page)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 bg-[var(--color-brand)] px-4 py-3.5 text-white">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--color-gold)]">
              PLACE ORDER
            </p>
            <h2
              id="order-dialog-title"
              className="font-sans text-[16px] leading-snug font-extrabold"
            >
              {itemLabel}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-white/15 text-xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 py-4">
          <label
            htmlFor="delivery-location"
            className="text-[13px] font-bold text-[var(--color-ink)]"
          >
            Delivery location
          </label>
          <textarea
            id="delivery-location"
            ref={inputRef}
            rows={2}
            value={location}
            onChange={(event) => {
              setLocation(event.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Debiso, near the Kan Royal filling station"
            className="mt-1.5 w-full resize-none rounded-[var(--radius)] border border-[var(--color-line)] bg-white px-3 py-2 text-[14px] text-[var(--color-ink)] outline-none focus:border-[var(--color-brand)]"
          />
          {error && (
            <p className="mt-1 text-[12px] font-medium text-[var(--color-accent)]">
              {error}
            </p>
          )}

          <label
            htmlFor="call-line"
            className="mt-3 block text-[13px] font-bold text-[var(--color-ink)]"
          >
            Call line
          </label>
          <input
            id="call-line"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              if (phoneError) setPhoneError("");
            }}
            placeholder="e.g. 024 123 4567"
            className="mt-1.5 w-full rounded-[var(--radius)] border border-[var(--color-line)] bg-white px-3 py-2 text-[14px] text-[var(--color-ink)] outline-none focus:border-[var(--color-brand)]"
          />
          {phoneError && (
            <p className="mt-1 text-[12px] font-medium text-[var(--color-accent)]">
              {phoneError}
            </p>
          )}

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-[#25D366] px-4 py-2.5 text-[14px] font-bold text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
            </svg>
            Send My Order
          </button>
        </form>
      </div>
    </div>
  );
}
