import React from 'react';
import './Explore.css';
import { menu_list } from '../../assets/assets';

const Explore = ({ category, setCategory }) => {
  return (
    <div className="Explore-Menu" id="Explore-menu">
      <h1>Explore Our Menu</h1>
      <div className="Explore_Menu_list">
        {menu_list.map((item, index) => (
          <div
            key={index}
            className="list-item"
            onClick={() =>
              setCategory(prev => (prev === item.menu_name ? "All" : item.menu_name))
            }
          >
            <img
              className={`Circle-img ${category === item.menu_name ? "active" : ""}`}
              src={item.menu_img}
              alt={item.menu_name}
            />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default Explore;
