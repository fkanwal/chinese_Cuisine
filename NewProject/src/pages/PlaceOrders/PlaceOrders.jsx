import React, { useContext } from 'react'
import './PlaceOrders.css'
import { StoreContext } from '../../components/Context/StoreContext'

const PlaceOrders = () => {
    const {getTotalCartItem}=useContext(StoreContext);
  return (
    <div>
       <form className='Place-order'>
        <div className="Above-side">
            <h3 className='title'>Delivery Information</h3>
          <div className='multi-feild'>
            <input type='text' placeholder='Enter Your name'/>
            <br/>
              <input type='text' placeholder='Email Address'/>
                 <br/>
                <input type='text' placeholder='Contact'/>
                   <br/>
                  <input type='text' placeholder='Address'/>
                     <br/>
                    <input type='text' placeholder='City'/>
                       <br/>
                      <input type='text' placeholder='zip'/>
          </div>
        </div>
        <div className="bottom-side">
            <div className='cart-total'>
                <h3>Cart Total</h3>
                <div>
                    <div className='cart-details'>
                        <p>Subtotal</p>
                        <p>{getTotalCartItem()}</p>

                    </div>
                    <hr/>
                    <div className='cart-details'>
                        <p>Delivery Fee</p>
                        <p>200</p>
                    </div>
                    <hr/>
                    <div className='cart-details'>
                        <p>Total</p>
                        <p>{getTotalCartItem()+200}</p>
                    </div>
                </div>



            </div>
        </div>
       </form>
      
    </div>
  )
}

export default PlaceOrders
