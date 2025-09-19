import React, { useRef } from 'react';
import './NavigationBar.css';
import Index from './Index';
import emailjs from '@emailjs/browser';

import Instagram from './Images/Instagram.png'
import Email from './Images/Email.png'
import Facebook from './Images/facebook.png'
import Github from './Images/GitHub.png'
import Linkedin from './Images/LinkedIn.png'

const Contact = () => {
    const form = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_m41gxcq',         
            'template_ju1fg4p',        
            form.current,
            'xZri_92t1rYlOmo5n'     
        )
        .then((result) => {
            alert('Message sent successfully!');
            form.current.reset(); 
        })
        .catch((error) => {
            console.error(error.text);
            alert('Failed to send message. Please try again.');
        });
    };

    return (
        <div>
            <Index />
            <div className="Contact" id="Contact">
                <h1>Contact</h1>
            </div>

            <section id="contact" className="section">
                <form className="contact-form" ref={form} onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Your Name" required />
                    <input type="email" name="email" placeholder="Your Email" required />
                    <textarea name="message" placeholder="Your Message" required></textarea>
                    <button type="submit">Send</button>
                </form>
            </section>

            <footer className="footer">
                    <div className="social">
                        <a href="https://www.instagram.com/_mr.yashwanth_17?igsh=Mnl3OG5jZmppazN4" target="_blank" rel="noreferrer">
                            <img src={Instagram} alt="Instagram" />
                        </a>
                        <a href="mailto:yash.chinthala2001@gmail.com">
                            <img src={Email} alt="Email" />
                        </a>
                        <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                            <img src={Facebook} alt="Facebook" />
                        </a>
                        <a href="https://github.com/Yashwanth1731" target="_blank" rel="noreferrer">
                            <img src={Github} alt="GitHub" />
                        </a>
                        <a href="https://www.linkedin.com/in/yashwanth-chinthala" target="_blank" rel="noreferrer">
                            <img src={Linkedin} alt="LinkedIn" />
                        </a>
                    </div>
                    <div className="copy">
                        <p>&copy; 2025 Yashwanth Chinthala. All rights reserved.</p>
                    </div>
                </footer>
        </div>
    );
};

export default Contact;
