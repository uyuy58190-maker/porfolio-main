import React from "react";
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import css from "./Showcase.module.scss";
import { textVariant, fadeIn } from "../../utils/motion";

const cells = [
  { src: "/lottie/code-dark.lottie", size: "main" },
  { src: "/lottie/coding.lottie", size: "small" },
  { src: "/lottie/database-v2.lottie", size: "small" },
];

const Showcase = () => {
  return (
    <section className={`paddings ${css.wrapper}`}>
      <div className={`innerWidth ${css.container}`}>
        <motion.div
          variants={textVariant(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
          className={css.heading}
        >
          <h2>
            Building at the intersection of{" "}
            <span className={css.gradientText}>design &amp; code</span>
          </h2>
        </motion.div>

        <motion.div
          variants={fadeIn("up", "tween", 0.2, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          className={css.grid}
        >
          {cells.map((cell) => (
            <div
              className={`${css.cell} ${
                cell.size === "main" ? css.cellMain : css.cellSmall
              }`}
              key={cell.src}
            >
              <DotLottieReact
                src={cell.src}
                loop
                autoplay
                layout={{ fit: "contain", align: [0.5, 0.5] }}
                renderConfig={{ autoResize: true }}
                className={css.lottie}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Showcase;
