import React, { useState } from "react";
import IntroAnimation from "./componants/IntroAnimation";

import Navber from "./componants/Navber";
import Home from "./section/Home";
import About from "./section/About";
import Project from "./section/Project";
import Expraince from "./section/Expraince";
import Skills from "./section/Skills";
import Footer from "./section/Footer";
import Testmonial from "./section/Testmonial";
import Contact from "./section/Contact";
import CustomeCursor from "./componants/CustomeCursor";

const App = () => {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      {!introFinished && (
        <IntroAnimation
          onFinish={() => setIntroFinished(true)}
        />
      )}

      <div
        className={`relative gradient text-white ${
          !introFinished ? "hidden" : "block"
        }`}
      >
        <CustomeCursor />
        <Navber />
        <Home />
        <About />
        <Skills />
        <Project />
        <Expraince />
        <Testmonial />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default App;