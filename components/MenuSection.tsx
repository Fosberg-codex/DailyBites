import type { MenuSection as MenuSectionType } from "@/lib/menu-data";
import MenuItemCard from "./MenuItemCard";

type MenuSectionProps = {
  section: MenuSectionType;
};

export default function MenuSection({ section }: MenuSectionProps) {
  return (
    <section id={section.id} className="scroll-mt-24 pt-6 md:pt-10 lg:pt-14">
      <div className="mb-4 flex items-center gap-3 md:mb-5 lg:mb-6">
        <h2 className="shrink-0 font-sans text-[22px] leading-none font-extrabold tracking-tight text-[var(--color-ink)] md:text-[28px] lg:text-[34px]">
          {section.name}
        </h2>
        <div className="h-px flex-1 bg-[var(--color-line)]" />
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5">
        {section.items.map((item) => (
          <MenuItemCard key={item.id} item={item} sectionName={section.name} />
        ))}
      </div>
    </section>
  );
}
