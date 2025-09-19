import React from 'react';
import './Tools.css';
import VSCodeIcon from './Images/vscode.png';
import GithubIcon from './Images/GitHub.png';
import Postman from './Images/postman.png';
import FigmaIcon from './Images/figma.png';
import MySQL from './Images/mysql.png';
import Eclipse from './Images/eclipse.png'
import Index from './Index';



const Tools = () => {
    return (
        <div>
            <Index />
            <div className="Tools" id="Tools">
                <h1>Tools I Use</h1>
                <div className="tools-sec">
                    <div className="tool-container a1">
                        <img src={VSCodeIcon} alt="VS Code" /><br />
                        <p><b>VS Code</b></p>
                        <p>My daily code editor</p>
                    </div>
                    <div className="tool-container a2">
                        <img src={Eclipse} alt="Eclipse" /><br />
                        <p><b>Eclipse</b></p>
                        <p>Java development environment</p>
                    </div>
                    <div className="tool-container a3">
                        <img src={MySQL} alt="MySQL" /><br />
                        <p><b>MYSQL</b></p>
                        <p>RelationaDB management system</p>
                    </div>
                    <div className="tool-container a4">
                        <img src={Postman} alt="VS Code" /><br />
                        <p><b>VS Code</b></p>
                        <p>API development and testing</p>
                    </div>
                    <div className="tool-container a5">
                        <img src={GithubIcon} alt="GitHub" /><br />
                        <p><b>Git and GitHub</b></p>
                        <p>Version control and collaboration</p>
                    </div>
                    <div className="tool-container a6">
                        <img src={FigmaIcon} alt="Figma" /><br />
                        <p><b>Figma</b></p>
                        <p>UI/UX design tool</p>
                    </div>
                </div>

                
            </div>
        </div>
    );
};

export default Tools;
