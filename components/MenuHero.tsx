import Image from "next/image";

export default function MenuHero() {
  return (
    <section className="px-4 pt-2">
      <div className="relative overflow-hidden rounded-[var(--radius)] bg-[#922423] px-6 py-7">
        <div className="relative z-10 max-w-[55%]">
          <p className="mb-2 text-[11px] font-medium tracking-[0.2em] text-[var(--color-gold)]">
            — DINE-IN
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[42px] leading-[1.05] font-medium text-white">
            Our menu
          </h1>
        </div>

        <div className="pointer-events-none absolute top-1/2 right-3 h-[132px] w-[132px] -translate-y-1/2 sm:right-6 sm:h-[148px] sm:w-[148px]">
          <div className="absolute inset-0 rounded-[var(--radius)] border border-[var(--color-gold)]/50" />
          <div className="absolute inset-[6px] rounded-[var(--radius)] border border-[var(--color-gold)]/35" />
          <div className="absolute inset-[12px] overflow-hidden rounded-[var(--radius)]">
            <Image
              src="/cfine.svg"
              alt="DailyBites"
              fill
              className="object-contain p-1"
              sizes="148px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
