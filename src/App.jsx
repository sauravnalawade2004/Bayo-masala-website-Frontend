import React, { useState } from "react"
import Navbar from "./components/navbar/navbar"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home"
import Cart from "./pages/Cart/Cart"
import Placeorder from "./pages/Placeorder/Placeorder"
import Footer from "./components/Footer/Footer"
import Login from "./components/login-pop/login-pop"
import Verify from "./pages/Verify/verify"
import MyOrder from "./pages/MyOrders/Myorders"
import Products from "./pages/Products/Products"
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import B2BEnquiry from "./pages/B2BEnquiry/B2BEnquiry"
import EnquiryForm from './components/EnquiryForm';
import EnquiryList from './components/EnquiryList';

function App() {
  
   const [showLogin, setShowLogin] = useState(false);

  return (
    <BrowserRouter>
      <>
       {showLogin?<Login setShowLogin={setShowLogin}/>:<></>}
        <div className="app">
          <Navbar setShowLogin={setShowLogin}/>
         <Routes>
           <Route path= "/" element={<Home />}></Route>
           <Route path="/products" element={<Products />}></Route>
           <Route path="/about" element={<About />}></Route>
           <Route path="/contact" element={<Contact />}></Route>
           <Route path="/b2b-enquiry" element={<B2BEnquiry />}></Route>
           <Route path="/cart" element={<Cart />}></Route>
           <Route path="/order" element={<Placeorder />}></Route>
           <Route path="/verify" element={<Verify />}></Route>
           <Route path="/myorders" element={<MyOrder/>}></Route>
           <Route path="/enquiry-form" element={<EnquiryForm />} />
           <Route path="/enquiry-list" element={<EnquiryList />} />
          </Routes>
        </div>
        <Footer />
        
      </>
    </BrowserRouter>
  )
}

export default App
