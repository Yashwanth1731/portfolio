import React from 'react'
import './NavigationBar.css';
import Index from './Index';
import AiVariant from './Pdf/Chinthala Yashwanth.pdf'
import rinex from './Pdf/Chinthala Yashwanth - Internship  Completion Certificate.pdf'

const Experience = () => {
  return (
    <div>
      <Index />
      <div className="exp" id="exp">
        <div className="exp-header">
          <h1>Experience</h1>
        </div>
        <div className="exp-box">
          <div className="exp-one">
            <h2>FULL STACK INTERN</h2>
            <p className="para">
              Successfully completed a Full Stack Java Developer internship at AI Variant. Developed a real-time <b>Human Resource Management System (HRMS)</b> as a project using technologies like <b>Java, Spring Boot, ReactJS, and MySQL</b>. Took responsibility for both <b>frontend and backend development</b>, focusing on REST API integration, responsive UI design, and secure data management. This experience enhanced my skills in building end-to-end enterprise-level applications.
            </p>
            <p className="Ctid"><b>Duration :</b> 24th Mar 2025 - 24th Jun 2025</p>
            <button>
              <a href={AiVariant} target="_blank" rel="noopener noreferrer" className="cert-btn">Click here</a>
            </button>
          </div>
          <div className="exp-two">
            <h2>WEB DEVELOPMENT INTERN</h2>
            <p className="para">
              Successfully completed a Web Development internship at Rinex Technologies in collaboration with Future Netwings. Gained practical experience in building responsive web pages using <b>HTML, CSS, JavaScript</b>. Worked on UI design fundamentals and enhanced frontend development skills through hands-on tasks and mini-projects. This internship laid a strong foundation in web design, code structure, and real-world development practices.
            </p>
            <p className="Ctid"><b>Duration :</b> 6 Jul 2023 - 29 Aug 2023</p>
            <button>
              <a href={rinex} target="_blank" rel="noopener noreferrer" className="cert-btn">Click here</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Experience;
