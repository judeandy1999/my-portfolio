import Image from "next/image";
import { skillIconSrc, skillLabel } from "@/lib/data";

type SkillIconProps = {
  skill: string;
  size?: number;
  framed?: boolean;
};

export default function SkillIcon({ skill, size = 34, framed = false }: SkillIconProps) {
  return (
    <div className="group/skill relative flex items-center justify-center">
      <div
        className={
          framed
            ? "flex h-14 w-14 items-center justify-center rounded-full bg-transparent transition-transform duration-300 group-hover/skill:scale-110 dark:bg-[#383e52]"
            : "flex items-center justify-center"
        }
      >
        <Image
          src={skillIconSrc(skill)}
          alt={skillLabel(skill)}
          width={size}
          height={size}
          className={`object-contain${skill === "vercel" ? " dark:invert" : ""}`}
        />
      </div>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#01861e] bg-white px-2 py-1 text-xs font-medium text-[#01861e] opacity-0 shadow-sm transition-opacity group-hover/skill:opacity-100 dark:border-[#6da77a] dark:bg-gray-950 dark:text-[#6da77a]">
        {skillLabel(skill)}
      </span>
    </div>
  );
}
