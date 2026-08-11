import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import css from "./Comments.module.scss";
import { comments, sliderSettings } from "../../utils/data";
import { staggerChildren, textVariant } from "../../utils/motion";

const Comments = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <div className={`innerWidth ${css.container}`}>
        <motion.div variants={textVariant(0.2)} className={`flexCenter ${css.heading}`}>
          <div>
            <span className="primaryText">Other projects</span>
            <p style={{ marginTop: "10px" }}>A few more things I've built</p>
          </div>
        </motion.div>

        <Slider {...sliderSettings} className={css.slider}>
          {comments.map((item, index) => (
            <div key={index} className={css.slide}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={css.card}
              >
                <img src={item.img} alt={item.name} />
                <span className={css.name}>{item.name}</span>
                <span className="secondaryText">{item.post}</span>
                <p className={css.comment}>{item.comment}</p>
              </a>
            </div>
          ))}
        </Slider>
      </div>
    </motion.section>
  );
};

export default Comments;
