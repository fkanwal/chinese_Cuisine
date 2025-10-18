import React, { useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom'; // ✅ Correct import

const NavBar = ({setShowLogin,showSearch, setShowSearch,searchTerm, setsearchTerm}) => {
 
  const [menu, setMenu] = useState('Home');

  return (
    <div className="NavBar">
     <Link to='/'><img src={assets.Logo} alt="Logo" className="Logo" /></Link> 

      <ul className="navbar-menu">
        <li>
          <Link to="/" onClick={() => setMenu('Home')} className={menu === 'Home' ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <a href="#AppDownload" onClick={() => setMenu('App')} className={menu === 'App' ? 'active' : ''}>
            App
          </a>
        </li>
        <li>
          <a href="#Explore-menu" onClick={() => setMenu('Menu')} className={menu === 'Menu' ? 'active' : ''}>
            Menu
          </a>
        </li>
        <li>
          <a href="#Footer" onClick={() => setMenu('Contact')} className={menu === 'Contact' ? 'active' : ''}>
            Contact
          </a>
        </li>
      </ul>

      <div className="navBar_right">
        <img
          src={assets.icon1}
          alt="search"
          onClick={() => setShowSearch(!showSearch)}
          style={{ cursor: 'pointer' }}
        />
       

        {showSearch && <input type="text" placeholder="Search..."   value={searchTerm}
            onChange={(e) => setsearchTerm(e.target.value)} className="search-input" />}

        <div className="navBar_search">
          <Link to='/cart'> <img src={assets.icon2} alt="cart" /></Link>
        </div>

        <div className="navBar_cart">
         <img src={assets.icon3} alt="notification" />
        </div>

        <button onClick={()=>setShowLogin(true)}>Sign in</button>
      </div>
    </div>
  );
};

export default NavBar;
