import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Portfolio from "./components/Portfolio/Portfolio";
import Comments from "./components/Comments/Comments";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <Experience />
      <Portfolio />
      <Comments />
      <Footer />
    </div>
  );
};

export default App;
