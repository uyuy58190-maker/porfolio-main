import { FaReact } from "react-icons/fa";
import { CiMobile1 } from "react-icons/ci";
import { MdMobileFriendly } from "react-icons/md";
import { BsDatabaseCheck } from "react-icons/bs";

export const projectExperience = [
  {
    name: "Back-end development",
    projects: " Nodejs, Expressjs, Spring Boot",
    icon: BsDatabaseCheck,
    bg: "#286F6C",
  },
  {
    name: "Front-end development",
    projects: "Reactjs, Nextjs, Angular",
    icon: FaReact,
    bg: "#EEC048",
  },
  {
    name: "Mobile development",
    projects: "Native, React native",
    icon: MdMobileFriendly,
    bg: "#F26440",
  },
];

export const WhatDoIHelp = [
  "I'm here to help solve your web-related challenges. Whether it's building websites or digital products, I use my skills in web development to create solutions that work for you.",
  "Let's collaborate to improve your online presence and achieve your goals together.",
];

export const workExp = [
  {
    place: "VNPT Green",
    tenure: "10/2024 - Now",
    role: "Web Developer",
    projects: [
      {
        name: "Agricultural Information Management System (AIMS)",
        role: "Full-stack Developer",
        responsibilities: [
          "Developed full-stack features for Forestry, Livestock, Fisheries, Irrigation,... modules.",
          "Built RESTful APIs using Spring Boot and integrated them with Angular applications.",
          "Implemented Excel import/export functionality and optimized MySQL database operations.",
          "Collaborated with QA and team members to deliver features on schedule.",
        ],
        tech: "Angular, Spring Boot, MySQL, RESTful APIs",
      },
      {
        name: "Dog & Cat Management and Rabies Prevention System",
        role: "Front-end Developer",
        responsibilities: [
          "Developed pet management modules, including vaccination schedules and records.",
          "Built responsive user interfaces and integrated RESTful APIs.",
          "Fixed bugs and implemented new features based on customer requirements.",
        ],
        tech: "Angular",
      },
      {
        name: "National Livestock Database System",
        role: "Front-end Developer",
        responsibilities: [
          "Developed and maintained new features based on customer requirements.",
          "Built responsive UI components and integrated backend APIs.",
          "Fixed bugs and improved application performance.",
        ],
        tech: "Angular",
      },
    ],
  },
  {
    place: "FPT Software",
    tenure: "april 2023 - october 2023",
    role: "Full-stack Developer Intern",
    projects: [
      {
        name: "F-Soft Internal Website",
        role: "Full-stack Developer",
        responsibilities: [
          "Participated in building an internal website for F-Soft during the internship period.",
          "Developed RESTful APIs with Node.js for querying and managing data.",
          "Built user interfaces with React and integrated them with the backend APIs.",
          "Worked on database design and operations to support application features.",
        ],
        tech: "Node.js, Express, React, MySQL",
      },
    ],
  },
];

export const comments = [
  {
    name: "Ecommerce website",
    post: "Expressjs/Reactjs",
    comment:
      "Experience our MERN Ecommerce Web, seamlessly integrating MongoDB, Express.js, React.js, and Node.js for a dynamic online shopping experience. Browse, buy, and sell with ease on our intuitive platform.",
    img: "./mern.png",
    link: "https://github.com/phantu820/pan-ecommerce",
  },
  {
    name: "Contract management app",
    post: "React native/Typescript",
    comment:
      "A digital contract management app built with React Native and TypeScript, supporting online contract signing and streamlined document workflows.",
    img: "./rn.png",
    link: "https://github.com/aloconcoc/tdocman-app",
  },
  {
    name: "Blackpink",
    post: "Html/Css/Js",
    comment:
      "A Blackpink fan website built with plain HTML, CSS, and JavaScript, featuring a clean layout and smooth interactions without any framework overhead.",
    img: "./html.png",
    link: "https://github.com/phantu820/blackpink",
  },
  {
    name: "Movies website",
    post: "Expressjs/Reactjs",
    comment:
      "Explore our Movies Web platform, your gateway to a vast collection of films curated for every taste. Discover, watch, and review movies with ease, creating your personalized cinematic experience effortlessly.",
    img: "./mern.png",
    link: "https://github.com/phantu820/mymovie-app",
  },
  {
    name: "Chat realtime website",
    post: "Expressjs/Reactjs",
    comment:
      "Engage in real-time conversations with our Chat Realtime platform, connecting users seamlessly for instant communication. Experience dynamic interactions with peers or clients, fostering collaboration and swift decision-making.",
    img: "./mern.png",
    link: "https://github.com/phantu820/chat-realtime-v1",
  },
  {
    name: "Food recipe app",
    post: "React native",
    comment:
      "Discover culinary delights with our Food Recipe App, your go-to source for delicious recipes and culinary inspiration. From quick meals to gourmet delights, explore a world of flavors at your fingertips.",
    img: "./mern.png",
    link: "https://github.com/phantu820/recipe-food-app",
  },
  {
    name: "Notes app",
    post: "Native",
    comment:
      "Unleash your productivity with our Notes App, simplifying the process of capturing, organizing, and accessing your thoughts on the go. Seamlessly sync across devices and never miss an idea again.",
    img: "./andr.jpg",
    link: "https://github.com/phantu820/note_pro",
  },
  {
    name: "Weather app",
    post: "React native",
    comment:
      "A React Native weather app delivering real-time forecasts and location-based weather updates with a smooth, native mobile experience.",
    img: "./rn.png",
    link: "https://github.com/phantu820/Weather-App",
  },
  {
    name: "Learn Everything",
    post: "Vanilla JS/SQL",
    comment:
      "A Vietnamese-language coding practice site with 76 in-browser JavaScript exercises and 81 SQL exercises (running SQLite via sql.js), plus a lesson dashboard for tracking progress.",
    img: "./jssql.svg",
    link: "https://github.com/aloconcoc/learn-everything",
  },
];

export const sliderSettings = {
  dots: true,
  infinite: false,
  speed: 1000,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  touchMove: true,
  useCSS: true,

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
