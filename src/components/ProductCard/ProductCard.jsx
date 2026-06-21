import React, { useContext } from 'react';
import './ProductCard.css';
import { assets } from '../../assets/frontend_assets/assets';
import { StoreContext } from '../../context/storecontext';

const ProductCard = ({ id, name, price, description, image, weight, size = 'compact' }) => {
  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext);

  return (
    <div className={`product-card ${size}`}>
      <div className="image-wrapper">
        <img src={url + '/images/' + image} alt={name} className="product-image" />
        {!cartItems?.[id] ? (
          <img className="add-btn" onClick={() => addToCart(id)} src={assets.add_icon_white} alt="add" />
        ) : (
          <div className="product-counter">
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="remove" />
            <p>{cartItems?.[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="add" />
          </div>
        )}
      </div>

      <div className="card-body">
        <div className="card-title">
          <p className="name">{name}</p>
          <span className="weight">{weight}</span>
        </div>
        <p className="desc">{description}</p>
        <div className="price">₹{price}</div>
      </div>
    </div>
  );
};

export default ProductCard;
