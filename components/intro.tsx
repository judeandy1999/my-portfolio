'use client';

import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';
import { Typewriter } from "react-simple-typewriter";

export default function Intro() {
  return (
    <section className="flex flex-col items-center justify-center h-[75vh]">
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
                "I am a full stack Software Engineer/Software Developer with expertise in web development, CMS and database management.",
                "A team player with strong problem-solving skills.",
                "I am versatile and able to quickly learn and adapt to new frameworks and technologies.",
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
    </section>
  );
}