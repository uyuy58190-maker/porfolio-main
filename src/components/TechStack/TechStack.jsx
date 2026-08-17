import React from "react";
import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiNetlify,
  SiFirebase,
  SiVercel,
  SiAngular,
  SiAntdesign,
  SiBootstrap,
  SiExpress,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiSqlite,
  SiPrisma,
  SiFigma,
  SiGithub,
  SiGitlab,
  SiGit,
  SiArduino,
  SiPostman,
} from "react-icons/si";
import css from "./TechStack.module.scss";
import { textVariant } from "../../utils/motion";

const technologies = [
  { name: "C", icon: SiC, color: "#a8b9cc" },
  { name: "CSS3", icon: SiCss3, color: "#1572B6" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "Java", icon: FaJava, color: "#f89820" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Vercel", icon: SiVercel, color: "#000000" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "Ant Design", icon: SiAntdesign, color: "#0170FE" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { name: "Next JS", icon: SiNextdotjs, color: "#000000" },
  { name: "NodeJS", icon: SiNodedotjs, color: "#339933" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "React Native", icon: SiReact, color: "#61DAFB" },
  { name: "React Query", icon: SiReactquery, color: "#FF4154" },
  { name: "Redux", icon: SiRedux, color: "#764ABC" },
  { name: "Socket.io", icon: SiSocketdotio, color: "#010101" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "SQLite", icon: SiSqlite, color: "#003B57" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "GitLab", icon: SiGitlab, color: "#FC6D26" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Arduino", icon: SiArduino, color: "#00979D" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
];

const half = Math.ceil(technologies.length / 2);
const rows = [technologies.slice(0, half), technologies.slice(half)];

const TechStack = () => {
  return (
    <motion.section
      variants={textVariant(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <div className={`innerWidth ${css.container}`}>
        <div className={`flexCenter ${css.heading}`}>
          <div>
            <span className="primaryText">Tech Stack</span>
            <p style={{ marginTop: "10px" }}>Tools & technologies I work with</p>
          </div>
        </div>

        {rows.map((row, rowIndex) => {
          const track = [...row, ...row];
          return (
            <div className={css.marqueeWrapper} key={rowIndex}>
              <div
                className={`${css.marquee} ${rowIndex === 1 ? css.reverse : ""}`}
              >
                {track.map((tech, index) => {
                  const Icon = tech.icon;
                  return (
                    <div className={css.item} key={`${tech.name}-${index}`}>
                      <Icon className={css.icon} style={{ color: tech.color }} />
                      <span>{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default TechStack;
