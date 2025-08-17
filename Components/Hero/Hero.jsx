import React from 'react'
import './Hero.css'
import proflie from "../../assets/proflie.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";
const Hero = () =>{
    return(
        <div id='home' className='hero'>
        <img src={proflie} alt="" height="250px" width="290px"/>
        <h1><span>I'm Vaira Selvi</span> ,Machine learning developer based in india.</h1>
       <p>I am a machine learning developer from Virudhunagar ,Tamilnadu</p>
        <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
        <div className="hero-resume">My resume</div>     
        </div>
        </div>
    )
}
export default Hero;