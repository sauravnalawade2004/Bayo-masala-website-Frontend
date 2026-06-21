import React, { useContext }  from 'react';
import './navbar.css';
import { assets } from '../../assets/frontend_assets/assets';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/storecontext';





const Navbar = ({setShowLogin}) => {

    const [menu, setMenu] = useState("home");
    
    const {getTotalCartAmount,token,setToken} = useContext(StoreContext);
    
    const navigate = useNavigate();

    const Logout = () => {
         localStorage.removeItem("token");
         setToken("");
         navigate("/")
    }
    
    return (
        <>
        <div className="navbar">
           <Link to='/'><img src={assets.logo} alt="Logo" className="logo" /></Link> 
            <ul className="navbar-menu">
                <Link to='/' onClick={ () => setMenu("home")} className={menu==="home"?"active":""}>home</Link>
                <Link to='/products' onClick={ () => setMenu("products") }  className={menu==="products"?"active":""}>products</Link>
                <Link to='/about' onClick={ () => setMenu("about") } className={menu==="about"?"active":""}>about us</Link>
                <Link to='/contact' onClick={ () => setMenu("contact") } className={menu==="contact"?"active":""}>contact us</Link>
                <Link to='/b2b-enquiry' onClick={ () => setMenu("b2b-enquiry") } className={menu==="b2b-enquiry"?"active":""}>b2b enquiry</Link>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt="serach" />
                <div className="navbar-search-icon">
                   <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                <div className={getTotalCartAmount()===0?"":"dot"}>
                </div>
                </div>
                {!token?<button onClick={ () =>setShowLogin(true)}>sign in</button>
                 :<div className='navbar-profile'>
                    <img src={assets.profile_icon} alt="" />
                      <ul className="nav-profile-dropdown">
                        <li onClick={()=>navigate('/myorders')} ><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                        <hr />
                        <li onClick={Logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
                      </ul>
                  </div>}
                
            </div>
        </div>
        </>
    )
}

export default Navbar;

