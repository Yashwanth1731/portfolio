import React from 'react';
import './style.css'
import './Skills.css';
import './About.css';
import './footer.css';
import './Project.css';
import './Certificate.css';
import './NavigationBar.css';
import './Experience.css';
import './Education.css'
import { Link } from 'react-router-dom';
import portfolioImage from './Images/YashwanthPortfolio.png';



const Index = () => {
    return (
        <div>
            <nav>
                <div className="logo-image">
                    <img src={portfolioImage} alt="Portrait of Yashwanth" />
                </div>
                <div className="logo"><span>P</span>ortfolio</div>
                <div className="list">
                    <ul>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/skills">Skills</Link></li>
                        <li><Link to="/eduacation">Education</Link></li>
                        <li><Link to="/projects">Projects</Link></li>
                        <li><Link to="/experience">Experience</Link></li>
                        <li><Link to="/certificates">Certificates</Link></li>
                        <li><Link to="/tools">Tools</Link></li>
                        <li><Link to="/contact">Contact me</Link></li>
                    </ul>
                </div>
            </nav>
        </div>
    );
};

export default Index;
