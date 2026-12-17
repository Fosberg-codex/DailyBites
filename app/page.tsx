import CategoryTabs from "@/components/CategoryTabs";
import LaunchGiveaway from "@/components/LaunchGiveaway";
import MenuHeader from "@/components/MenuHeader";
import MenuHero from "@/components/MenuHero";
import MenuSection from "@/components/MenuSection";
import { menuSections } from "@/lib/menu-data";

export default function Home() {
  return (
    <div className="min-h-full bg-[var(--color-page)]">
      <div className="mx-auto min-h-screen w-full max-w-md pb-10">
        <MenuHeader />
        <LaunchGiveaway />
        <MenuHero />

        <div className="px-4">
          <CategoryTabs sections={menuSections} />

          <main>
            {menuSections.map((section) => (
              <MenuSection key={section.id} section={section} />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
