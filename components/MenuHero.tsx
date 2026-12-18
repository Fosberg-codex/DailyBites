import Image from "next/image";

export default function MenuHero() {
  return (
    <section className="px-4 pt-2 md:px-8 md:pt-4">
      <div className="relative overflow-hidden rounded-[var(--radius)] bg-[#922423] px-6 py-7 md:px-10 md:py-12 lg:px-14 lg:py-16">
        <div className="relative z-10 max-w-[55%]">
          <p className="mb-2 text-[11px] font-medium tracking-[0.2em] text-[var(--color-gold)] md:mb-3 md:text-[13px] lg:text-[15px]">
            — DINE-IN
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[42px] leading-[1.05] font-medium text-white md:text-[64px] lg:text-[88px]">
            Our menu
          </h1>
          <p className="mt-3 hidden max-w-md text-[15px] leading-6 text-white/80 md:block lg:max-w-lg lg:text-[18px] lg:leading-7">
            Fried rice, jollof, pizza, burgers, shawarma and more. Pick your
            favourite and place your order on WhatsApp.
          </p>
        </div>

        <div className="pointer-events-none absolute top-1/2 right-3 h-[132px] w-[132px] -translate-y-1/2 sm:right-6 sm:h-[148px] sm:w-[148px] md:right-10 md:h-[200px] md:w-[200px] lg:right-14 lg:h-[260px] lg:w-[260px]">
          <div className="absolute inset-0 rounded-[var(--radius)] border border-[var(--color-gold)]/50" />
          <div className="absolute inset-[6px] rounded-[var(--radius)] border border-[var(--color-gold)]/35" />
          <div className="absolute inset-[12px] overflow-hidden rounded-[var(--radius)]">
            <Image
              src="/cfine.svg"
              alt="DailyBites"
              fill
              className="object-contain p-1"
              sizes="(min-width: 1024px) 260px, (min-width: 768px) 200px, 148px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
