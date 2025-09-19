// //========================PortFolio ========================//

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./Portfolio/About";
import Index from "./Portfolio/Index";
import Skills from "./Portfolio/Skills";
import Project from "./Portfolio/Project";
import Certificate from "./Portfolio/Certificate";
import Contact from "./Portfolio/Contact";
import Tools from "./Portfolio/ToolsUsed";
import Education from "./Portfolio/Education";
import Experience from "./Portfolio/Experience";

function App() {
  return (
    <Router>
      <Routes>
            <Route path="/" element={<About />} />
            <Route path="/about" element={<About/>}/>
            <Route path="/skills" element={<Skills/>}/>
            <Route path="/eduacation" element={<Education/>}/>
            <Route path="/projects" element={<Project/>}/>
            <Route path="/experience" element={<Experience/>}/>
            <Route path="/certificates" element={<Certificate/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            <Route path="/tools" element={<Tools/>}/>
      </Routes>
    </Router>
  );
}

export default App;

