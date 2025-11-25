import React from 'react'
import "./Contact.css"
import msg_icon from "../../assets/msg-icon.png"
import mail_icon from "../../assets/mail-icon.png"
import phone_icon from "../../assets/phone-icon.png"
import location_icon from "../../assets/location-icon.png"
import { useState } from 'react'
import white_arrow from "../../assets/white-arrow.png"
const Contact = () => {


  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "5cbaaf4c-39dc-44a7-9283-787f2436a40a");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");

    event.target.reset();
  };



  return (
    <div className='contact'>
        <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Lorem ipsum dolor sit amet
                     consectetur adipisicing elit.
                      Ratione sit id quidem ullam 
                      culpa molestiae, rem sint facilis
                       ducimus, veniam incidunt earum fuga aliquid unde? 
                    Laudantium nisi id doloribus voluptate.</p>

            <ul>
                <li><img src={mail_icon} alt="" />contact@gmail.com</li>
                <li><img src={phone_icon} alt="" />+1:123456789</li>
                <li><img src={location_icon} alt="" />xyz address</li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label>Your name</label>
                <input type="text" name='name' placeholder='Enter your name' required/>

                <label>Phone Number</label>
                <input type="tel" name='phone' placeholder='Enter your mobile number' required/>

                <label>Write Your message here</label>
                <textarea name="message" id="" rows="6" placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact
