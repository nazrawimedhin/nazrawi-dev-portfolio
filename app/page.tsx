import React from "react";
import Home from "./home/page";
import Education from "./education/page";
import Services from "./services/page";
import Skills from "./skills/page";
import Projects from "./projects/page";
import Experience from "./experience/page";
import Footer from "../components/footer";
import Header from "../components/header";

function page() {
  return (
    <>
      <Header />
      <Home />
      <Education />
      <Services />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </>
  );
}

export default page;
