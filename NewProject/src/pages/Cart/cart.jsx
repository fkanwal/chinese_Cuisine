import React, { useContext } from 'react'
import './cart.css'
import { StoreContext } from '../../components/Context/StoreContext'
import { useNavigate } from 'react-router-dom';


const cart = () => {
  const { cartItems, foodList, removeFromCart } = useContext(StoreContext);
  const navigate=useNavigate();

  return (
    <div className='cart'>
      <div className="cartItem">
        <div className="cartItem-title">
          <p>Items</p>
          <p>Title</p>
          <p>price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {foodList.map((item, index) => {
          if (cartItems[item.id] > 0) {
            return (
              <div key={item.id}>
                <div className='cartItem-title cartItem-items'>
                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{item.price}</p>
                  <p>{cartItems[item.id]}</p>
                  <p>{item.price * cartItems[item.id]}</p>
                  <p onClick={() => removeFromCart(item.id)} className='cross'>X</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <button onClick={()=>navigate('/PlaceOrders')}>Checkout</button>
    </div>
  )
}

export default cart
