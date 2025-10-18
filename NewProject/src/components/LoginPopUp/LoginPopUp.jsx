import React, { useState } from 'react'
import './LoginPopUp.css'
import { assets } from '../../assets/assets';


const LoginPopUp = ({setShowLogin}) => {
  const [currState,setCurrState] = useState("Log In")
  return (
    <div className='Login-popup'>
        <form className="Login-popup-container">
            <div className='title'>
                <h2>{currState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross} alt=''/>
                
            </div>
            <div className='input'>
              {currState==="Log In"?<></>:<input type='text' placeholder='Name required'/>}
                <input type='text' placeholder='Email'/>
                 <input type='text' placeholder='Password'/>
            </div>
            <button>{currState==="Sign Up"?"Create Account":"Log in"}</button>
            <div className="Login-condition">
              <input type='checkbox' required/>
              <p>By Continuing, I agree to the terms & privacy Policy</p></div>
            
              {currState==="Log In"?
              <p>Create a New Account?<span onClick={()=>setCurrState("Sign Up")}>Click here..</span></p>
              :<p>Already have an  Account?<span onClick={()=>setCurrState("Log In")}>Click here..</span></p>}
            

        </form>
      
    </div>
  )
}

export default LoginPopUp
