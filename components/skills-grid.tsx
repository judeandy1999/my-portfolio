import React from "react";
import { skillsData } from "@/lib/data";
import SkillIcon from "./skill-icon";
import SectionContainer from "./section-container";
import { motion } from "framer-motion";

export default function SkillsGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, rotate: -800, x: -300, y: 0 },
    visible: { opacity: 1, rotate: 0, x: 0, y: 0 },
  };

  return (
    <SectionContainer title="Skills">
      <motion.div
        className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 gap-2 dark:gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            className="relative group flex flex-col items-center justify-center text-center gap-2"
            variants={cardVariants}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
            }}
          >
            {/* Skill Icon with Hover Animation */}
            <SkillIcon skill={skill} size={34} framed />
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}