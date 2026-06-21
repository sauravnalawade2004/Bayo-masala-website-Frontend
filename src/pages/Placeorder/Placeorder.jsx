import React, { useContext, useEffect, useState } from "react";
import './Placeorder.css';
import { StoreContext } from "../../context/storecontext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Placeorder = () => {

    const { getTotalCartAmount, token, food_list, cartItems, url, clearCart } = useContext(StoreContext);
    const navigate = useNavigate();

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    });

    const [loading, setLoading] = useState(false);

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const placeOrder = async (e) => {
        e.preventDefault();

        let orderItems = [];
        food_list.forEach((item) => {
            if (cartItems[item._id] > 0) {
                orderItems.push({
                    product:  item._id,
                    quantity: cartItems[item._id],
                    name:     item.name,
                    price:    item.sellingPrice ?? item.price ?? 0,
                });
            }
        });

        if (orderItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const orderData = {
            items: orderItems,
            address: {
                street:    data.street,
                city:      data.city,
                state:     data.state,
                country:   data.country,
                pincode:   data.zipcode,
                phone:     data.phone,
                firstName: data.firstName,
                lastName:  data.lastName,
                email:     data.email,
                name:      `${data.firstName} ${data.lastName}`.trim(),
            },
            paymentMethod: "ONLINE",
            totalAmount:   getTotalCartAmount() + 2,
        };

        setLoading(true);
        try {
            const response = await axios.post(
                `${url}/app/order/place`,
                orderData,
                { headers: { token } }
            );

            if (response.data.success && response.data.session_url) {
                // Stripe payment only: redirect to Stripe checkout
                // Cart will be cleared in verify.jsx after payment success
                window.location.replace(response.data.session_url);
            } else {
                alert(response.data.message || "Error placing order");
            }
        } catch (error) {
            const msg = error.response?.data?.message || "Something went wrong. Please try again.";
            console.error("Place order error:", error.response?.data);
            alert(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate('/cart');
        } else if (getTotalCartAmount() === 0) {
            navigate('/cart');
        }
    }, [token]);

    return (
        <form onSubmit={placeOrder} className="place-order">
            <div className="place-order-left">
                <p className="title">Delivery Information</p>
                <div className="multi-fields">
                    <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder="First Name" />
                    <input required name="lastName"  onChange={onChangeHandler} value={data.lastName}  type="text" placeholder="Last Name" />
                </div>
                <input required name="email"  onChange={onChangeHandler} value={data.email}  type="email" placeholder="Email Address" />
                <input required name="street" onChange={onChangeHandler} value={data.street} type="text"  placeholder="Street" />
                <div className="multi-fields">
                    <input required name="city"  onChange={onChangeHandler} value={data.city}  type="text" placeholder="City" />
                    <input required name="state" onChange={onChangeHandler} value={data.state} type="text" placeholder="State" />
                </div>
                <div className="multi-fields">
                    <input required name="zipcode" onChange={onChangeHandler} value={data.zipcode} type="text" placeholder="Zip / Pincode" />
                    <input required name="country" onChange={onChangeHandler} value={data.country} type="text" placeholder="Country" />
                </div>
                <input required name="phone" onChange={onChangeHandler} value={data.phone} type="tel" placeholder="Phone" />
            </div>

            <div className="place-order-right">
                <div className="cart-total">
                    <h2>Cart Total</h2>
                    <div>
                        <div className="cart-total-details">
                            <p>Subtotal</p>
                            <p>₹{getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <p>Delivery Fee</p>
                            <p>₹{getTotalCartAmount() === 0 ? 0 : 2}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <b>Total</b>
                            <b>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
                        </div>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? "Placing Order..." : "PROCEED TO PAYMENT"}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default Placeorder;