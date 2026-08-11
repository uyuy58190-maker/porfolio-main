import React, { useEffect, useState } from "react";
import css from "./Header.module.scss";
import { FaSun, FaMoon, FaUser, FaBriefcase, FaEnvelope, FaLaptopCode } from "react-icons/fa";

const navLinks = [
  { label: "About", href: "#about", icon: FaUser },
  { label: "Experience", href: "#experience", icon: FaLaptopCode },
  { label: "Portfolio", href: "#portfolio", icon: FaBriefcase },
  { label: "Contact", href: "#contact", icon: FaEnvelope },
];

const Header = () => {
  const [theme, setTheme] = useState("light");
  const [scrolled, setScrolled] = useState(false);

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
    </header>
  );
};

export default Header;
