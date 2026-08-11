import React from "react";
import { footerVariants, staggerChildren } from "../../utils/motion";
import css from "./Footer.module.scss";
import { motion } from "framer-motion";
import { FaFacebookF, FaGithub } from "react-icons/fa";
import { SiLeetcode, SiZalo } from "react-icons/si";

const socials = [
  { icon: FaFacebookF, href: "https://www.facebook.com", label: "Facebook" },
  { icon: FaGithub, href: "https://www.github.com/phantu820", label: "Github" },
  { icon: SiLeetcode, href: "https://www.leetcode.com/", label: "Leetcode" },
  { icon: SiZalo, href: "https://www.zalo.com/", label: "Zalo" },
];

const Footer = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="contact"></a>

      <motion.div variants={footerVariants} className={`innerWidth ${css.container}`}>
        <div className={css.top}>
          <div className={css.left}>
            <span>
              Let's make something <br />
              amazing together.
            </span>
            <a className={css.emailBtn} href="mailto:tu416164@gmail.com">
              Chat with me →
            </a>
          </div>

          <div className={css.right}>
            <div className={css.info}>
              <span>Based in</span>
              <p className={css.location}>Ha Noi, Vietnam</p>
            </div>

            <div className={css.socials}>
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={css.socialIcon}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={css.bottom}>
          <span>© {new Date().getFullYear()} Tu. All rights reserved.</span>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Footer;
