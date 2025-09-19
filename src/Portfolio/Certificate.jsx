import React from 'react';
import './NavigationBar.css';
import Index from './Index';
import excelr from "./Pdf/Yashwanth_excelR_certificate.pdf";
import codetantra from './Pdf/Yashwanth_codetantra.pdf';
import rinex from './Pdf/RINEX Course completeion.pdf';

const Certificate = () => {
  return (
    <div>
      <Index />
      <div className="certificates" id="Certificates">
        <div className="certificate-header">
          <h1>CERTIFICATES</h1>
        </div>

        <div className="certificate-box">
          <div className="one">
            <h2>JAVA FULL STACK DEVELOPER</h2>
            <p className="para">
              Completed an in-depth training program covering full stack development using Java. Acquired
              hands-on experience with front-end technologies (HTML, CSS, JavaScript, React.js), back-end
              frameworks (Java, Spring Boot), and database management (MySQL). The course emphasized real-world
              projects, REST API development, version control (GitHub), and deployment practices.
            </p>
            <p className="Ctid"><b>Certificate ID:</b> 10892/EXCELR/13052025</p>
            <button>
              <a href={excelr} target="_blank" rel="noopener noreferrer" className="cert-btn">Click here</a>
            </button>
          </div>

          <div className="two">
            <h2>PYTHON LANGUAGE TRAINING</h2>
            <p className="para">
              Successfully completed a Python programming course focused on core and intermediate concepts
              including data types, control structures, functions, object-oriented programming, file handling,
              and exception management. Also included placement support sessions such as aptitude training and
              technical interviews preparation.
            </p>
            <p className="Ctid"><b>Certificate ID:</b> CT635-tn0j06m-cf0</p>
            <button>
              <a href={codetantra} target="_blank" rel="noopener noreferrer" className="cert-btn">Click here</a>
            </button>
          </div>

          <div className="three">
            <h2>WEB DEVELOPMENT COURSE</h2>
            <p className="para">
              Completed a practical-oriented course on modern web development. Gained proficiency in HTML, CSS,
              JavaScript, and responsive design principles. Explored client-side scripting & UI/UX fundamentals,
              with project work focused on building fully responsive websites and interfaces.
            </p>
            <p className="Ctid"><b>Certificate ID:</b> WD23-RNC0-7053</p>
            <button>
              <a href={rinex} target="_blank" rel="noopener noreferrer" className="cert-btn">Click here</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
