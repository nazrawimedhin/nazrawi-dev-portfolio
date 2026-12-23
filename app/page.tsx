import Home from "./home/page";
import Education from "./education/page";
import Projects from "./projects/page";
import Experience from "./experience/page";
import Contact from "./contact/page";
import About from "./about/page";
import Footer from "../components/footer";
import PageGap from "@/components/pageGap";

function page() {
  return (
    <>
      <Home />
      <PageGap />

      <Experience />
      <PageGap />

      <Projects />
      <PageGap />

      <Education />
      <PageGap />

      <About />
      <PageGap />

      <Contact />
      <PageGap />

      <Footer />
    </>
  );
}

export default page;
