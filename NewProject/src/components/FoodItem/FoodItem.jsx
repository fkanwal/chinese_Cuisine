import React, { useContext} from 'react'; // ✅ You forgot to import useState
import './FoodItem.css';
import { assets } from '../../assets/assets'; // ✅ Make sure the path is correct
import { StoreContext } from '../Context/StoreContext';

const FoodItem = ({ id, name, description, image, price }) => {
  
const {addToCart,cartItems,removeFromCart} = useContext(StoreContext) ;

  return (
    <div className='Food-item'>
      <div className="item-image-container">
        <img className='item-image' src={image} alt={name} />

        {!cartItems[id] ? (
          <img
            className='add'
            onClick={() => addToCart(id)}
            src={assets.add}
            alt='Add'
          />
        ) : (
          <div className='item-counter'>
             <img
              onClick={() =>removeFromCart(id)}
              src={assets.minus}
              alt="Remove One"
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.counter}
              alt="Add One"
            />
          </div>
        )}
      </div>

      <div className='item-info'>
        <p>{name}</p>
      </div>

      <p className='item-description'>{description}</p>
      <p className='item-price'>${price}</p>
    </div>
  );
};

export default FoodItem;
