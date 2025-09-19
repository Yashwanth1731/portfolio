import React from 'react'
import './NavigationBar.css'
import Index from './Index'

const Project = () => {
    return (
        <div>
            <Index />
            <div className="main" id="Projects">
                <h1>PROJECTS</h1>
                <div className="project">
                    <table>
                        <tbody>
                            <tr>
                                <td>
                                    <h2>HRMS</h2>
                                </td>
                                <td>
                                    <p>
                                        Built with Spring Boot, ReactJS, and MySQL.
                                        Developed modules for employee management, attendance, and training.
                                        Integrated JWT authentication and RESTful APIs for secure access.
                                        Crafted a responsive UI using ReactJS and Bootstrap.
                                        Optimized for smooth HR operations and user experience.
                                    </p>
                                </td>
                                <td>
                                    <button>
                                        <a href="https://github.com/Yashwanth1731/HumanResourceManagementSystem" target="_blank" rel="noopener noreferrer">
                                            Click here
                                        </a>
                                    </button>
                                </td>
                            </tr>
<br />
                            <tr>
                                <td>
                                    <h2>Healthcare Chatbot</h2>
                                </td>
                                <td>
                                    <p>
                                        Developed a Healthcare Chatbot using Python and Machine Learning that collects user inputs such as name and symptoms, then provides relevant health precautions.
                                        Integrated Natural Language Processing (NLP) to interpret user queries and offer personalized suggestions.
                                        Designed to assist users in taking initial steps before consulting a doctor.
                                    </p>
                                </td>
                                <td>
                                    <button>
                                        <a href="#Health">
                                            Click here
                                        </a>
                                    </button>
                                </td>
                            </tr>
<br />
                            <tr>
                                <td>
                                    <h2>House Price Prediction</h2>
                                </td>
                                <td>
                                    <p>
                                        Built a machine learning model in Python to predict house prices based on user-provided requirements such as number of rooms, bathrooms, balcony, floor, and other features.
                                        Used libraries like Pandas, NumPy, and Scikit-learn for data preprocessing and model training.
                                        Designed to help users estimate property costs based on their preferences.
                                    </p>
                                </td>
                                <td>
                                    <button>
                                        <a href="#House">
                                            Click here
                                        </a>
                                    </button>
                                </td>
                            </tr>
<br />
                            <tr>
                                <td>
                                    <h2>QR Generator</h2>
                                </td>
                                <td>
                                    <p>
                                        Created a web-based QR Code Generator using HTML, CSS, and JavaScript.
                                        The application allows users to enter any text, and instantly generates a corresponding QR code using Javas.js.
                                        Designed a simple and responsive interface for seamless user interaction.
                                    </p>
                                </td>
                                <td>
                                    <button>
                                        <a href="https://github.com/Yashwanth1731/Qr_generator.git" target="_blank" rel="noopener noreferrer">
                                            Click here
                                        </a>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Project
