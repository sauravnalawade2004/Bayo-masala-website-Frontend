import { createContext, useEffect, useState } from "react";
import axios from "axios";
import API, { createEnquiry, getEnquiries } from '../api';

export const StoreContext = createContext({});

const StoreContextProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState({});

    let url = import.meta.env.VITE_API_URL || "http://localhost:3000";
    if (url.endsWith('/app')) {
        url = url.slice(0, -4);
    }

    const [token, setToken]       = useState("");
    const [food_list, setFoodList] = useState([]);
    const [user, setUser]          = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError]        = useState(null);

    const addToCart = async (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
        if (token) {
            try {
                await axios.post(url + "/app/cart/add", { itemId }, { headers: { token } });
            } catch (error) {
                if (error.response?.data?.message?.includes("token") || error.response?.data?.message?.includes("login")) {
                    localStorage.removeItem("token");
                    setToken("");
                }
            }
        }
    };

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        if (token) {
            try {
                await axios.post(url + "/app/cart/remove", { itemId }, { headers: { token } });
            } catch (error) {
                if (error.response?.data?.message?.includes("token") || error.response?.data?.message?.includes("login")) {
                    localStorage.removeItem("token");
                    setToken("");
                }
            }
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                if (itemInfo) {
                    const price = itemInfo.sellingPrice ?? itemInfo.price ?? 0;
                    totalAmount += price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const loadCartData = async (token) => {
        try {
            const response = await axios.post(url + "/app/cart/get", {}, { headers: { token } });
            if (response.data.success) {
                setCartItems(response.data.cartData || {});
            }
        } catch (error) {
            if (error.response?.data?.message?.includes("token") || error.response?.data?.message?.includes("login")) {
                localStorage.removeItem("token");
                setToken("");
                setCartItems({});
            }
        }
    };

    const fetchfood_list = async () => {
        try {
            const response = await axios.get(url + "/app/food/list");
            const list =
                response.data.products ||
                response.data.data ||
                response.data.items ||
                response.data.foods ||
                [];
            if (list.length === 0) {
                console.warn("fetchfood_list: empty list — check /app/food/list response shape:", response.data);
            }
            setFoodList(list);
        } catch (error) {
            console.error("Error fetching products:", error);
            setFoodList([]);
        }
    };

    useEffect(() => {
        async function loadData() {
            await fetchfood_list();
            if (localStorage.getItem("token")) {
                setToken(localStorage.getItem("token"));
                await loadCartData(localStorage.getItem("token"));
            }
        }
        loadData();
    }, []);

    const login = async (credentials) => {
        setIsLoading(true);
        try {
            const response = await API.post('/user/login', credentials);
            localStorage.setItem('token', response.data.token);
            setToken(response.data.token);
            setUser(response.data.user);
            setError(null);
        } catch (err) {
            setError(err.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken('');
        setUser(null);
        setCartItems({});
    };

    // Clears cart locally AND on backend
    const clearCart = async () => {
        setCartItems({});
        if (token) {
            try {
                // Try to clear backend cart — best effort, don't block on failure
                await axios.post(url + "/app/cart/clear", {}, { headers: { token } });
            } catch {
                // Backend may not have a /clear endpoint — that's fine,
                // the cart is already empty locally and will reload fresh next session
                console.warn("clearCart: backend clear skipped (endpoint may not exist)");
            }
        }
    };

    const submitEnquiry = async (enquiryData) => {
        setIsLoading(true);
        try {
            const response = await createEnquiry(enquiryData);
            setError(null);
            return response;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const fetchEnquiries = async () => {
        setIsLoading(true);
        try {
            const data = await getEnquiries();
            setError(null);
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const contextvalue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getTotalCartAmount,
        url,
        token,
        setToken,
        user,
        setUser,
        login,
        logout,
        submitEnquiry,
        fetchEnquiries,
        isLoading,
        error,
    };

    return (
        <StoreContext.Provider value={contextvalue}>
            {children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;