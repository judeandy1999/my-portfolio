'use client';

import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

export default function DarkModeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    const initialMode = root.classList.contains('dark');
    setIsDarkMode(initialMode);
  }, []);

  const toggleDarkMode = () => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDarkMode(!isDarkMode);
  };

  return (
    <>
      {/* Toggle Switch for Desktop */}
      <label className="relative items-center cursor-pointer hidden lg:inline-flex">
        <input
          type="checkbox"
          checked={isDarkMode}
          onChange={toggleDarkMode}
          className="sr-only peer"
        />
        <div className="w-12 h-6 bg-gray-200 border border-gray-300 dark:border-gray-600 rounded-full peer dark:bg-gray-700 peer-checked:bg-[#6da77a] transition-all"></div>
          <span className="absolute left-[0.8px] top-[5px] w-5.5 h-5.5 bg-white rounded-full flex items-center justify-center peer-checked:translate-x-6 transition-transform dark:bg-gray-300">
            {isDarkMode ? (
              <FontAwesomeIcon icon={faMoon} className="text-gray-700 dark:text-gray-900" />
            ) : (
              <FontAwesomeIcon icon={faSun} className="text-yellow-500" />
            )}
          </span>
      </label>

      {/* Clickable Icon for Mobile and Tablet */}
      <label className="mr-2 relative items-center cursor-pointer inline-flex lg:hidden">
        <input
          type="checkbox"
          checked={isDarkMode}
          onChange={toggleDarkMode}
          className="sr-only peer"
        />
        <div className="mt-1 w-10 h-5 bg-gray-200 border border-gray-300 dark:border-gray-600 rounded-full peer dark:bg-gray-700 peer-checked:bg-[#6da77a] transition-all"></div>
        <span className="absolute left-[0.8px] top-[9px] w-4.5 h-4.5 bg-white rounded-full flex items-center justify-center peer-checked:translate-x-5 transition-transform dark:bg-gray-300">
          {isDarkMode ? (
            <FontAwesomeIcon icon={faMoon} size="xs" className="text-gray-700 dark:text-gray-900" />
          ) : (
            <FontAwesomeIcon icon={faSun} size="xs" className="text-yellow-500" />
          )}
        </span>
      </label>
    </>
  );
}