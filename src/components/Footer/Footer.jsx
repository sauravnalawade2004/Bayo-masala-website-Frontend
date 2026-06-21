import React from "react";
import './Footer.css'
import { assets } from "../../assets/frontend_assets/assets";


const Footer = () => {
    return (
        <div className="footer" id="footer">
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>saurav nalawade the full stack mern developer want to <br/>build 2 project in dec. and all concpets of react and node and js <br /> mern interview repaaration with deployement and devops  domain knowledge</p>
                     <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div> 
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+91-9887766554</li>
                        <li>abc1234@gmail.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copy-right">Copyright 2025 @ Company.com - All Right Reserved</p>
        </div>
    )
};

export default Footer;