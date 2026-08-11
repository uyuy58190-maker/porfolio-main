import React from "react";
import { fadeIn, slideIn, staggerContainer } from "../../utils/motion";
import css from "./Hero.module.scss";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className={`paddings ${css.wrapper}`}>
      <a className="anchor" id="hero-top"></a>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`innerWidth ${css.container}`}
      >
        <motion.div variants={fadeIn("right", "tween", 0.2, 1)} className={css.content}>
          <span className={css.greeting}>👋 Hey there,</span>
          <h1 className={css.title}>I'm Tu.</h1>
          <p className={css.subtitle}>
            I create beautiful simple things,
            <br />
            and I love what I do.
          </p>

          <div className={css.actions}>
            <a
              className={css.primaryBtn}
              href="https://www.topcv.vn/xem-cv/ClsDVQMAAgAHCQFXBVwLUw0NAwFdBwJSUgpRUQ7f08"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check my CV
            </a>
            <a className={css.secondaryBtn} href="#portfolio">
              View my work
            </a>
          </div>

          <div className={css.stats}>
            <div className={css.stat}>
              <span className={css.statValue}>FPT</span>
              <span className={css.statLabel}>Graduate Student</span>
            </div>
            <div className={css.divider} />
            <div className={css.stat}>
              <span className={css.statValue}>Backend / Frontend</span>
              <span className={css.statLabel}>Developer</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeIn("left", "tween", 0.3, 1)} className={css.visual}>
          <div className={css.blob} />
          <div className={css.dots} />

          <motion.img
            variants={slideIn("up", "tween", 0.5, 1.3)}
            src="./avt.png"
            alt="Tu"
            className={css.avatar}
          />

          <motion.div variants={fadeIn("up", "tween", 0.8, 0.8)} className={css.floatingCard}>
            <img src="./certificate.png" alt="" />
            <div>
              <span>BACKEND/FRONTEND</span>
              <span>DEVELOPER</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className={css.scrollCue}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span />
      </motion.div>
    </section>
  );
};

export default Hero;
