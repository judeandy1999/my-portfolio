'use client';
import ExperienceCards from "@/components/experience-cards";
import SkillsGrid from "@/components/skills-grid";
import EducationCards from "@/components/education-cards";
import CertificationCards from "@/components/certification-cards";

export default function Page() {
  return (
    <main className="py-20 px-6 sm:px-10 lg:px-[12rem]">
      <SkillsGrid />
      <ExperienceCards />
      <EducationCards />
      <CertificationCards />
    </main>
  );
}
