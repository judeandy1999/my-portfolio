'use client';

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { skillIconSrc } from "@/lib/data";

type ProjectProps = {
  title: string;
  description: string;
  tags: readonly string[];
  imageUrl: string;
  link: string;
  reversed?: boolean;
};

export default function WorkCard({ title, description, tags, imageUrl, link, reversed = false }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-250px 0px" });

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  const preview = (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md dark:border-white/15 dark:bg-[#1c2230]">
      <Image
        src={imageUrl}
        alt={title}
        fill
        sizes="(min-width: 1024px) 42rem, 100vw"
        className="object-cover object-center"
      />
    </div>
  );

  return (
    <motion.div
      ref={ref}
      className="relative my-14 grid w-full grid-cols-1 items-center justify-items-center gap-8 transition lg:grid-cols-2 lg:gap-12"
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 0.4,
      }}
    >
      <div className={`flex w-full justify-center ${reversed ? "lg:order-2" : ""}`}>
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className="w-full">
            {preview}
          </a>
        ) : (
          preview
        )}
      </div>
      <div className={`w-full px-6 text-center md:px-8 lg:px-4 lg:text-left ${reversed ? "lg:order-1" : ""}`}>
        <h2 className="mb-4 text-2xl leading-[1.2] text-[#01861e] dark:text-[#6da77a] md:text-3xl lg:max-w-3/4 lg:text-[3rem]">
          {title}
        </h2>
        <p className="text-base text-gray-700 dark:text-gray-200 md:text-lg">{description}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 lg:justify-start">
          {tags.map((tag) => (
            <div key={tag} className="h-8 w-8">
              <Image
                src={skillIconSrc(tag)}
                alt={tag}
                width={20}
                height={20}
                className={`object-contain${tag === "vercel" ? " dark:invert" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
