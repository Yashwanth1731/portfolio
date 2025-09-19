import React from 'react'
import './NavigationBar.css'
import Index from './Index'
import CV from './Pdf/Resume-session-sample.pdf'
import portfolioImage from './Images/YashwanthPortfolio.png';

const About = () => {
  return (
    <div>
      <Index />
      <aside id="About">
        <sidebar>
          <div className="left">
            <p>Hello...</p>
            <p className="UserName"><span>Y</span>ashwanth Chinthala</p>
            <div className="sec">
              <p>
                I'm a passionate and self-motivated Computer Science graduate who loves building things that make an impact.
                With hands-on experience during my internship, I’ve worked on real-world projects and developed strong problem-solving skills.
                I enjoy learning new technologies, collaborating with teams, and turning ideas into meaningful solutions.
              </p>
            </div>
            <div className="btn">
              <a href={CV} download="Yashwanth_Chinthala_Resume.pdf"><button>Download CV</button></a>
              <a href="tel:+91 7893153462"><button> Contact </button></a>
            </div>
          </div>
          <div className="right">
            <img src={portfolioImage} alt="Portrait of Yashwanth" width="330" height="300" />
          </div>
        </sidebar>
      </aside>
    </div>
  )
}

export default About
