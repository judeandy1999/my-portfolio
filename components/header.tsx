'use client';

import React, { useState } from "react";
import { links } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import DarkModeToggle from '@/components/dark-mode-toggle';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navbarVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.8 } },
  };

  return (
    <motion.header
      className="z-[999] relative"
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
    >
      <div className="dark:bg-gray-900 fixed top-0 w-full h-[3.5rem] sm:h-[3.25rem] bg-white backdrop-blur-[0.5rem] lg:h-[6rem]">
        <motion.nav
          className="fixed top-0 w-full h-full flex items-center justify-between px-4 lg:px-[5rem]"
          variants={navbarVariants}
        >
          <Link href="/">
            <Image
              height={40}
              width={200}
              src="/jconvencido.png"
              alt="jconvencido logo"
              className="mt-[0.5rem] lg:mt-0 sm:h-[50px] sm:w-[200px] lg:h-[65px] lg:w-[250px] dark:invert"
            />
          </Link>
          <div className="flex lg:hidden text-2xl">
            <DarkModeToggle />
            <button
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              ☰
            </button>
          </div>
          {/* Desktop Navigation */}
          <ul className="hidden lg:flex gap-[3rem] relative">
            {links.map((link) => (
              <li key={link.hash} className="text-2xl relative">
                <Link
                  href={link.hash}
                  className="transition-all"
                >
                  {link.name}
                </Link>
                {/* Animated underline */}
                {pathname === link.hash && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-[-4px] left-0 w-full h-[1px] dark:bg-[#6da77a] bg-[#01861e]"
                  />
                )}
              </li>
            ))}
            <DarkModeToggle />
          </ul>
        </motion.nav>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.ul
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="dark:bg-gray-900 absolute top-[3.5rem] left-0 w-full bg-white flex flex-col items-center gap-4 py-4 shadow-lg lg:hidden"
            >
              {links.map((link) => (
                <motion.li
                  key={link.hash}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2, delay: 0.1 }}
                  className="text-lg"
                >
                  <Link href={link.hash} onClick={() => setIsMenuOpen(false)}>
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}