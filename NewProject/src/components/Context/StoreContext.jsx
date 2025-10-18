//Share food item data across pages like home , cart and remove from cart 
// The store room = StoreContext
// The shelves = contextValue (holds cartItems, addToCart, etc.)
// The manager = StoreContextProvider (who provides the store to all other components)
// props like a function variable which pass data value
import { createContext, useEffect, useState } from "react";
import { foodList } from "../../assets/assets";


export const StoreContext = createContext(null) 
const StoreContextProvider = (props) =>{
    const[cartItems,setCartItem] = useState({});
    const addToCart=(itemId)=>{
        if(!cartItems[itemId]){
            setCartItem((prev)=>({...prev,[itemId]:1})) //{1:1} in console where it showing item count
        }
        else{
            setCartItem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }

    }
    const removeFromCart =(itemId)=>{
        setCartItem((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }
     const getTotalCartItem = () => {
  let totalAmount = 0;
  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      const itemInfo = foodList.find(
        (product) => product.id === (item)
      );

      if (itemInfo) {
        totalAmount += itemInfo.price * cartItems[item];
      } else {
        console.warn(`⚠️ Item with ID ${item} not found in foodList`);
      }
    }
  }
  return totalAmount;
};

    const contextValue={    //context Api u can share data globally
          foodList,
          cartItems,
          setCartItem,
          addToCart,
          removeFromCart,
          getTotalCartItem

    }
    return (
     <StoreContext.Provider value={contextValue}>
        {props.children}
     </StoreContext.Provider>
    )

}
export  default StoreContextProvider;