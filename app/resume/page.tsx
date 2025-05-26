'use client';
import ExperienceCards from "@/components/experience-cards";
import SkillsGrid from "@/components/skills-grid";
import EducationCards from "@/components/education-cards";

export default function Page() {
  return (
    <main className="py-28 px-6 sm:px-10 lg:px-[12rem]">
      <SkillsGrid />
      <ExperienceCards />
        <EducationCards />
    </main>
  );
}
