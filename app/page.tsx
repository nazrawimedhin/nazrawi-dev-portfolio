import React from "react";
import Home from "./home/page";
import Education from "./education/page";
import Projects from "./projects/page";
import Experience from "./experience/page";
import Footer from "../components/footer";
import PageGap from "@/components/pageGap";

function page() {
  return (
    <>
      <Home />
      <PageGap />
      <Projects />
      <PageGap />
      <Experience />
      <PageGap />
      <Education />
      <Footer />
    </>
  );
}

export default page;
