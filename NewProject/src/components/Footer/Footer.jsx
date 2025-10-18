import React from 'react'
import './Footer.css';
import { assets } from '../../assets/assets';

const Footer = () => {
    return (
        <div className='Footer' id='Footer'>
            <div className="Footer-content">
                <div className="Footer-left">
                    <div className="logo-row">
                        <img src={assets.Logo} alt="Logo" className="Logo-img" />
                        <h2>Chinese Cuisine</h2>
                    </div>
                    <p>Hi...This is Our website that is user friendly and it provide customize food what you want , you can add material according to your diet. A new feature it have that it also have voice search feature if you do not write you can speak and place your order....<b>Thank You</b></p>
                    <div className="social-media-icon">
                        <img src={assets.Lfb} alt="" />
                        <img src={assets.Linsta} alt="" />
                        <img src={assets.Ltiktok} alt="" />
                    </div>
                </div>
                <div className="Footer-center">
                    <h2>Company</h2>
                    <li>Home</li>
                    <li>Contact Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </div>
                <div className="Footer-right">
                    <h2>Get In touch</h2>
                    <li>+92 3136153823</li>
                    <li><b>Email</b>Chinese@Cuisine.com</li>

                </div>
            </div>
            <hr />
            <p className="Footer-copyright">© 2025 Chinese Cuisine. All rights reserved. </p>
        </div>
    )
}

export default Footer
