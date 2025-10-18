import React, { useState } from 'react'
import NavBar from './components/Navbar/NavBar'
import {Routes , Route} from 'react-router-dom'
import Home from './pages/Home/home'
import Cart from './pages/Cart/cart'
import Footer from './components/Footer/Footer'
import LoginPopUp from './components/LoginPopUp/LoginPopUp'
import PlaceOrders from './pages/PlaceOrders/PlaceOrders'


const App = () => {
  const [showLogin ,setShowLogin] = useState(false)
    const [showSearch, setShowSearch] = useState(false);
    const [searchTerm, setsearchTerm] = useState('');
    
   return (
    <>
     {/* ✅ Correct condition */}
      {showLogin && <LoginPopUp setShowLogin={setShowLogin} />}

   <div className='app'>
      <NavBar setShowLogin={setShowLogin}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        searchTerm={searchTerm}
        setsearchTerm={setsearchTerm}
      />
     <Routes>

        <Route path='/' element={<Home 
         searchTerm={searchTerm}
      setsearchTerm={setsearchTerm}
        />} />
        <Route path='/Cart' element = {<Cart/>}/>
        <Route path='/PlaceOrders' element = {<PlaceOrders/>}/> 
     </Routes>
    </div>
   <Footer/>

    </>
 
  )
}

export default App
