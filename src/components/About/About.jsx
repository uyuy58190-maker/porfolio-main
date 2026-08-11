import React from "react";
import { motion } from "framer-motion";
import css from "./About.module.scss";
import { WhatDoIHelp, projectExperience } from "../../utils/data";
import { fadeIn, staggerChildren, textVariant } from "../../utils/motion";

const About = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="about"></a>

      <div className={`innerWidth ${css.container}`}>
        <motion.div variants={textVariant(0.1)} className={`flexCenter ${css.heading}`}>
          <div>
            <span className="primaryText">About Me</span>
            <p style={{ marginTop: "10px" }}>What I do and how I can help</p>
          </div>
        </motion.div>

        <div className={css.content}>
          <motion.div variants={textVariant(0.2)} className={css.left}>
            {WhatDoIHelp.map((text, index) => (
              <p key={index} className="secondaryText">
                {text}
              </p>
            ))}
          </motion.div>

          <div className={css.right}>
            {projectExperience.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeIn("up", "tween", index * 0.2, 0.6)}
                  className={css.card}
                >
                  <div className={css.iconBox} style={{ background: item.bg }}>
                    <Icon size={22} color="#fff" />
                  </div>
                  <span className={css.name}>{item.name}</span>
                  <span className="secondaryText">{item.projects}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
