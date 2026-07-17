import React, { useEffect } from 'react'

import "./App.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';  
import Home from './Components/Home';
import Header from './Components/layout/Header';
import Footer from './Components/layout/Footer';
import Menus from './Components/Menus';
import { loadUser } from './redux/actions/userActions';
import store from './redux/store';
import Login from './Components/user/Login';
import Register from './Components/user/Register';
import Profile from './Components/user/Profile';
import UpdateProfile from './Components/user/UpdateProfile';
import ForgotPassword from './Components/user/ForgotPassword';
import NewPassword from './Components/user/NewPassword';
import Cart from './Components/cart/Cart';
import OrderSuccess from './Components/cart/OrderSuccess';
import ListOrders from './Components/order/ListOrders';
import OrderDetails from './Components/order/OrderDetails';
//import Delivery from "./Components/Delivery";

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



function App() {
  useEffect(() => {
    store.dispatch(loadUser())
  }, [])

  // if (loading && !isAuthenticated && user === null) return <Loader />;
 
  return (
    <>
    <ToastContainer />
      <Router>
        <div className='App'>
          <Header />
          <div className='container container-fluids'>
          <Routes>
            <Route path="/" element={<Home/>} exact/>
            <Route path="/eats/stores/search/:keyword" element={<Home/>} exact/>
            <Route path="/eats/stores/:id/menus" element={<Menus/>} />

            {/* user */}
            <Route path="/users/login" element={<Login/>} />
            <Route path="/users/signup" element={<Register/>} />
            <Route path="/users/me" element={<Profile/>} />
            <Route path="/users/me/update" element={<UpdateProfile/>} />
            <Route path="/users/forgotPassword" element={<ForgotPassword/>} />
            <Route path="/users/resetPassword/:token" element={<NewPassword/>} />

            {/* cart */}
            <Route path="/cart" element={<Cart />} />

            {/* order */}
            <Route path='/success' element={<OrderSuccess/>}/> 
            <Route path="/orders" element={<ListOrders />} />
            <Route path="/eats/orders/:id" element={<OrderDetails/>}/>

            {/* <Route path="/delivery" element={<Delivery />} /> */}
          </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </>
  )
}

export default App
