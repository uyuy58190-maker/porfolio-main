import React, { useEffect, useState } from "react";
import css from "./Header.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSun,
  FaMoon,
  FaUser,
  FaBriefcase,
  FaEnvelope,
  FaLaptopCode,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const navLinks = [
  { label: "About", href: "#about", icon: FaUser },
  { label: "Experience", href: "#experience", icon: FaLaptopCode },
  { label: "Portfolio", href: "#portfolio", icon: FaBriefcase },
  { label: "Contact", href: "#contact", icon: FaEnvelope },
];

const Header = () => {
  const [theme, setTheme] = useState("light");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <header className={`${css.header} ${scrolled ? css.scrolled : ""}`}>
      <div className={`innerWidth ${css.container}`}>
        <a href="#hero-top" className={css.logo}>
          Tu<span>.</span>
        </a>

        <button
          type="button"
          className={css.menuToggle}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>

        <nav className={css.nav}>
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} href={item.href} className={css.navLink}>
                <Icon size={13} />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className={css.actions}>
          <button
            type="button"
            className={css.themeToggle}
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <FaMoon size={14} /> : <FaSun size={14} />}
          </button>

          <a
            className={css.cvBtn}
            href="https://www.topcv.vn/xem-cv/ClsDVQMAAgAHCQFXBVwLUw0NAwFdBwJSUgpRUQ7f08"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={css.mobileMenu}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={css.mobileLink}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={14} />
                  {item.label}
                </a>
              );
            })}
            <a
              className={css.mobileCvBtn}
              href="https://www.topcv.vn/xem-cv/ClsDVQMAAgAHCQFXBVwLUw0NAwFdBwJSUgpRUQ7f08"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
