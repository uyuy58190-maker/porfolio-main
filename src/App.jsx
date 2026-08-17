import React from "react";
import BlackHoleBackground from "./components/BlackHoleBackground/BlackHoleBackground";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Portfolio from "./components/Portfolio/Portfolio";
import Comments from "./components/Comments/Comments";
import TechStack from "./components/TechStack/TechStack";
import Showcase from "./components/Showcase/Showcase";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app">
      <BlackHoleBackground />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Portfolio />
      <Comments />
      <TechStack />
      <Showcase />
      <Footer />
    </div>
  );
};

export default App;
