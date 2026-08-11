import React from "react";
import { motion } from "framer-motion";
import css from "./Experience.module.scss";
import { workExp } from "../../utils/data";
import { fadeIn, staggerChildren, textVariant } from "../../utils/motion";

const Experience = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="experience"></a>

      <div className={`innerWidth ${css.container}`}>
        <motion.div variants={textVariant(0.2)} className={`flexCenter ${css.heading}`}>
          <div>
            <span className="primaryText">Work experience</span>
            <p style={{ marginTop: "10px" }}>Where I've worked and what I've built</p>
          </div>
        </motion.div>

        <div className={css.list}>
          {workExp.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeIn("up", "tween", index * 0.2, 0.6)}
              className={css.item}
            >
              <div className={css.top}>
                <span className={css.role}>{item.role}</span>
                <span className={css.place}>{item.place}</span>
              </div>
              <span className={css.tenure}>{item.tenure}</span>

              {item.detail && <p className="secondaryText">{item.detail}</p>}

              {item.projects && (
                <div className={css.projects}>
                  {item.projects.map((project, projectIndex) => (
                    <div key={projectIndex} className={css.project}>
                      <div className={css.projectHeader}>
                        <span className={css.projectName}>{project.name}</span>
                        <span className={css.projectRole}>{project.role}</span>
                      </div>

                      <ul className={css.responsibilities}>
                        {project.responsibilities.map((task, taskIndex) => (
                          <li key={taskIndex}>{task}</li>
                        ))}
                      </ul>

                      <div className={css.techList}>
                        {project.tech.split(",").map((tech) => (
                          <span key={tech} className={css.techPill}>
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
