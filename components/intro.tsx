'use client';

import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';


console.log(motion);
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
          <p className="text-[#01861e] text-2xl font-bold md:text-[2xl] md:font-bold lg:text-[1.8rem] lg:font-extrabold">Hi, I am</p>
          <h1 className="text-[3rem] font-extrabold md:text-[3.5rem] lg:text-[4.3rem]">Jude Andy Convencido</h1>
          <h4 className="text-xl font-bold md:text-xl lg:text-2xl">Software Developer </h4>
          <p className="mt-4 md:text-l lg:text-xl">I am a passionate Software Engineer/Software Developer with expertise in web development, CMS and database management. A team player with strong problem-solving skills. I am versatile and able to quickly learn and adapt to new frameworks and technologies.</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex gap-4 mt-10"
          >
            <a className="flex items-center bg-[#01861e] text-white px-7 py-3 hover:bg-[#175925] rounded-full hover:scale-105 transition-all duration-500 ease-in-out">
              Download CV <FontAwesomeIcon className="ml-2" icon={faArrowDown} size="xs" />
            </a>
          </motion.div>
        </div>
    </section>
  )
}