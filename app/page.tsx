import CategoryTabs from "@/components/CategoryTabs";
import LaunchGiveaway from "@/components/LaunchGiveaway";
import MenuHeader from "@/components/MenuHeader";
import MenuHero from "@/components/MenuHero";
import MenuSection from "@/components/MenuSection";
import { menuSections } from "@/lib/menu-data";

export default function Home() {
  return (
    <div className="min-h-full bg-[var(--color-page)]">
      <div className="mx-auto min-h-screen w-full max-w-md pb-10 md:max-w-3xl md:pb-16 lg:max-w-6xl">
        <MenuHeader />
        <LaunchGiveaway />
        <MenuHero />

        <div className="px-4 md:px-8">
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
