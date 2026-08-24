import React from "react";
import { motion } from "framer-motion";
import css from "./Portfolio.module.scss";
import { fadeIn, staggerChildren, textVariant, textVariant2 } from "../../utils/motion";
const Portfolio = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}>

      <a className="anchor" id="portfolio"></a>

      <div className={`innerWidth flexCenter ${css.container}`}>


        <motion.div variants={textVariant(.4)} className={`flexCenter ${css.heading}`}>
          <div>
            <span className="primaryText">My standout project</span>
            <p style={{ marginTop: "10px" }}>Some of my passionate personal projects</p>
          </div>
        </motion.div>


        <div className={`flexCenter ${css.showCase}`}>
          <a href="https://github.com/aloconcoc/tretre" target="_blank" rel="noopener noreferrer"><motion.img variants={fadeIn("up", "tween", .5, .6)} src="./tretre.png" alt="tretre project" className={`${css.images}`} /></a>
          <a href="https://github.com/aloconcoc/minimal" target="_blank" rel="noopener noreferrer"><motion.img variants={fadeIn("up", "tween", .7, .6)} src="./minimal.png" alt="project" className={`${css.images}`} /></a>
          <a href="https://github.com/aloconcoc/learn-everything" target="_blank" rel="noopener noreferrer"><motion.img variants={fadeIn("up", "tween", .9, .6)} src="./learn-everything.png" alt="learn everything project" className={`${css.images}`} /></a>
        </div>
      </div>
    </motion.section>
  );
};

export default Portfolio;
