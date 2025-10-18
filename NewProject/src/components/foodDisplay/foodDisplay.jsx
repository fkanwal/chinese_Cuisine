import React, { useContext } from 'react';
import './foodDisplay.css';
import { StoreContext } from '../Context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category, searchTerm }) => {
  const { foodList = [] } = useContext(StoreContext) || {};

  // Convert search term once to lowercase
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return (
    <div className="foodDisplay" id="foodDisplay">
      <h2>Top Dishes Near You.....</h2>
      <div className="food_list">
        {foodList
          .filter((item) => {
            const matchCategory = category === 'All' || category === item.category;
            const matchSearch = item.name?.toLowerCase().includes(normalizedSearch);
            return matchCategory && matchSearch;
          })
          .map((item, index) => (
            <FoodItem
              key={item.id || index}
              id={item.id}
              name={item.name}
              image={item.image}
              description={item.description}
              price={item.price}
            />
          ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
