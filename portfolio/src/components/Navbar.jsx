import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdDarkMode, MdLightMode } from "react-icons/md";
import { useState, useEffect } from "react";

const getInitialTheme = () => {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem("theme");
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const Navbar = () => {
  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 dark:bg-white/10 backdrop-blur-xl border-b border-white/10 dark:border-black/10 text-white dark:text-black">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-black tracking-wide text-blue-400">
          Dnyaneshwar.
        </h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="flex gap-4 items-center">
          <a
            href="https://github.com/Dnyaneshwar7821"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/dnyaneshwar-algule-757758231"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} />
          </a>

          <a href="mailto:dnyaneshwaralgule2003@gmail.com" aria-label="Email">
            <MdEmail size={22} />
          </a>

          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-lg bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
          >
            {isDark ? <MdLightMode size={22} /> : <MdDarkMode size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;