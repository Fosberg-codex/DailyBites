"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuSection } from "@/lib/menu-data";

type CategoryTabsProps = {
  sections: MenuSection[];
};

export default function CategoryTabs({ sections }: CategoryTabsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const scrollingToRef = useRef<string | null>(null);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingToRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const activeTab = tabRefs.current[activeId];
    activeTab?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeId]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;

    scrollingToRef.current = id;
    setActiveId(id);

    const headerOffset = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top, behavior: "smooth" });

    window.setTimeout(() => {
      scrollingToRef.current = null;
    }, 700);
  }

  return (
    <nav
      className="sticky top-0 z-20 -mx-4 mt-4 bg-[var(--color-page)]/95 px-4 py-3 backdrop-blur-sm md:-mx-8 md:mt-6 md:px-8"
      aria-label="Menu categories"
    >
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap lg:justify-center lg:gap-2.5 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => {
          const isActive = section.id === activeId;

          return (
            <button
              key={section.id}
              ref={(node) => {
                tabRefs.current[section.id] = node;
              }}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`shrink-0 rounded-[var(--radius)] px-4 py-2.5 text-sm font-medium transition-colors lg:px-4 lg:py-3 lg:text-[15px] ${
                isActive
                  ? "bg-[var(--color-brand)] text-white"
                  : "bg-white text-[var(--color-ink)] shadow-sm"
              }`}
            >
              {section.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
