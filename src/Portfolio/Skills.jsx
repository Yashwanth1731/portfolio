import React from 'react'
import './NavigationBar.css'
import Index from './Index'

const Skills = () => {
  return (
    <div>
        <Index/>
          <section className="skill-set" id="Skills">
        <h1>Skills</h1>
        <div className="skills-wrapper">
            <div className="skill-box">
                <h3>Frontend</h3>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>React.js</li>
                    <li>Bootstrap</li>
                </ul>
            </div>
            <div className="skill-box">
                <h3>Backend</h3>
                <ul>
                    <li>Java</li>
                    <li>Core Java</li>
                    <li>Spring Boot</li>
                    <li>JDBC</li>
                    <li>Hibernate</li>
                </ul>
            </div>
            <div className="skill-box">
                <h3>Database</h3>
                <ul>
                    <li>MySQL</li>
                    <li>SQL</li>
                </ul>
            </div>
            <div className="skill-box">
                <h3>Tools & Technologies</h3>
                <ul>
                    <li>Git & GitHub</li>
                    <li>Postman</li>
                    <li>Eclipse</li>
                    <li>SpringToolSuite4</li>
                    <li>VS Code</li>
                </ul>
            </div>
            <div className="skill-box">
                <h3>Soft Skills</h3>
                <ul>
                    <li>Problem Solving</li>
                    <li>Communication</li>
                    <li>Team Collaboration</li>
                </ul>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Skills
