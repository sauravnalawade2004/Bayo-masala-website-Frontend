import React from "react";
import './Header.css'
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="header">
            <div className="header-content">
                <h2>Premium Spices & Masalas from Bayo Masala</h2>
                <p>Discover our authentic collection of premium spices and masalas, sourced from the finest ingredients and crafted with traditional expertise. Elevate your culinary creations with our pure, aromatic blends that bring authentic flavors to your kitchen.</p>
                <Link to="/products"><button>Explore Products</button></Link>
            </div>
        </div>
    )
}

export default Header;