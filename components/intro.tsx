'use client';

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';
import { Typewriter } from "react-simple-typewriter";

export default function Intro() {
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const updateHint = () => {
      const hero = document.getElementById("home-hero");
      if (!hero) {
        setShowScrollHint(window.scrollY < 48);
        return;
      }
      setShowScrollHint(hero.getBoundingClientRect().bottom > window.innerHeight * 0.35);
    };

    updateHint();
    window.addEventListener("scroll", updateHint, { passive: true });
    window.addEventListener("resize", updateHint);
    return () => {
      window.removeEventListener("scroll", updateHint);
      window.removeEventListener("resize", updateHint);
    };
  }, []);

  return (
    <section id="home-hero" className="relative flex h-[calc(100dvh-7rem)] flex-col items-center justify-center">
      <div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="md:max-w-[35rem] lg:max-w-[50rem] flex justify-center flex-col align-start"
        >
          <p className="dark:text-[#6da77a] text-[#01861e] text-xl font-bold md:text-[2xl] md:font-bold lg:text-[1.8rem] lg:font-extrabold">Hi, I am</p>
          <h1 className="text-[1.5rem] font-extrabold md:text-[2.5rem] lg:text-[3rem]">Jude Andy Convencido</h1>
          <h4 className="text-lg font-bold md:text-xl lg:text-2xl">Software Developer </h4>
          <p className="mt-4 text-sm md:text-l lg:text-xl">
            <Typewriter
              words={[
                "Full-stack software developer building SaaS platforms, AI-powered applications, and internal business systems.",
                "I take products from requirements through implementation, testing, deployment, and production support.",
                "Experienced with Next.js, React, TypeScript, .NET, SQL, and third-party integrations.",
              ]}
              loop={Infinity}
              cursor
              cursorStyle="|"
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex gap-4 mt-10"
        >
          <a
            href="/Jude_Andy_Convencido_-_Software_Developer__Software_Engineer.pdf"
            download="Jude_Andy_Convencido_CV.pdf"
            className="flex items-center dark:bg-[#000] bg-[#01861e] text-white px-7 py-3 hover:bg-[#175925] rounded-full hover:scale-105 transition-all duration-500 ease-in-out"
          >
            Download CV <FontAwesomeIcon className="ml-2" icon={faArrowDown} size="xs" />
          </a>
        </motion.div>
      </div>
      {showScrollHint && (
        <div className="absolute bottom-24 left-1/2 z-40 -translate-x-1/2">
          <button
            type="button"
            aria-label="Scroll to work"
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            className="scroll-down-hint flex h-[4.125rem] w-[4.125rem] items-center justify-center rounded-full border border-[#01861e]/50 bg-white/80 text-[#01861e] shadow-[0_4px_14px_rgba(1,134,30,0.16)] backdrop-blur-sm dark:border-[#6da77a]/50 dark:bg-gray-950/80 dark:text-[#6da77a]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[1.875rem] w-[1.875rem]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}