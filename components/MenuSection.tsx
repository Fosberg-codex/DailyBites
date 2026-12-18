import type { MenuSection as MenuSectionType } from "@/lib/menu-data";
import MenuItemCard from "./MenuItemCard";

type MenuSectionProps = {
  section: MenuSectionType;
};

export default function MenuSection({ section }: MenuSectionProps) {
  return (
    <section id={section.id} className="scroll-mt-24 pt-6">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="shrink-0 font-sans text-[22px] leading-none font-extrabold tracking-tight text-[var(--color-ink)]">
          {section.name}
        </h2>
        <div className="h-px flex-1 bg-[var(--color-line)]" />
      </div>

      <div className="flex flex-col gap-3.5">
        {section.items.map((item) => (
          <MenuItemCard key={item.id} item={item} sectionName={section.name} />
        ))}
      </div>
    </section>
  );
}
