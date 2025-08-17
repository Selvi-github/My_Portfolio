import React from 'react'
import './About.css'
import proflie from "../../assets/proflie.jpg";

const About = () =>{
    return(
        <div id='about' className="about">
        <div className="about-title">
            <h1>
                About Me
            </h1>
            
        </div>
        <div className='about-sections'>
            <div className='about-left'>
                <img src={proflie} alt=""/>
            </div>
            <div className="about-right">
                <div className='about-para'>
                  <p>I am an innovative and passionate Computer Science Engineering student with a strong interest in Artificial Intelligence ,Machine Learning , and Web Development. i enjoy exploring new technologies and turning ideas into real-world solutions - fom Ai-powered projects like next-word prediction and traffic flow prediction to web and moblie application with modern user-friendly designs. </p>
                </div>
                <div className='about-skills'>
                <div className='about-skill'>
                    <p>HTML & CSS</p><hr style={{width:"50%"}}/> </div>
                     <div className='about-skill'>
                    <p>JavaScript</p><hr style={{width:"60%"}}/> </div>
                     <div className='about-skill'>
                    <p>React JS</p><hr style={{width:"60%"}}/> </div>
                     <div className='about-skill'>
                    <p>Machine Learning</p><hr style={{width:"80%"}}/> </div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>20+</h1>
                <p>Projects completed in ML</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>8+</h1>
                <p>Projects completed in Web Development</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>10+</h1>
                <p>Presentations completed</p>
            </div>
            <hr/>

        </div>
        </div>
    )
}
export default About;