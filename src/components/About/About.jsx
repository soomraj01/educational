import React from 'react'
import "./About.css"
import about_img from "../../assets/about.png"
import play_icon from "../../assets/play-icon.png"
const About = () => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
                        <img src={play_icon} alt="" className='about-icon'/>

        </div>
         <div className="about-right">
            <h3>About Unversity</h3>
            <h2>Lorem, ipsum dolor sit amet consectet.</h2>
            
            <p>
               Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Eaque debitis, similique omnis minima
                 modi blanditiis a libero nam illum accusantium rem, alias
                voluptate fugit deserunt cum quos optio ducimus. Accusamus? 
            </p>
            <p>
               Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Eaque debitis, similique omnis minima
                 modi blanditiis a libero nam illum accusantium rem, alias
                voluptate fugit deserunt cum quos optio ducimus. Accusamus? 
            </p>
            <p>
               Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Eaque debitis, similique omnis minima
                 modi blanditiis a libero nam illum accusantium rem, alias
                voluptate fugit deserunt cum quos optio ducimus. Accusamus? 
            </p>
        </div>

    </div>
  )
}

export default About
