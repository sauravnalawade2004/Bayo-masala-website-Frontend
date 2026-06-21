import React, { useContext, useEffect, useState } from "react";
import './Myorders.css';
import { StoreContext } from "../../context/storecontext";
import axios from "axios";
import { assets } from "../../assets/frontend_assets/assets";

// ── Status colours ────────────────────────────────────────────────────────────
const ORDER_STATUS = {
    "CONFIRMED":   { bg: "#dbeafe", color: "#1e40af", label: "Confirmed"        },
    "PROCESSING":  { bg: "#fef9c3", color: "#854d0e", label: "Processing"       },
    "SHIPPED":     { bg: "#ede9fe", color: "#5b21b6", label: "Out for Delivery" },
    "DELIVERED":   { bg: "#dcfce7", color: "#166534", label: "Delivered"        },
    "PENDING":     { bg: "#f3f4f6", color: "#374151", label: "Pending"          },
    "CANCELLED":   { bg: "#fee2e2", color: "#991b1b", label: "Cancelled"        },
};

const PAY_STATUS = {
    "PAID":   { bg: "#dcfce7", color: "#166534", label: "✓ Paid"           },
    "UNPAID": { bg: "#fef9c3", color: "#854d0e", label: "⏳ Payment Pending" },
    "FAILED": { bg: "#fee2e2", color: "#991b1b", label: "✕ Failed"         },
};

const Badge = ({ map, value, fallback }) => {
    const meta = map[value] || { bg: "#f3f4f6", color: "#555", label: fallback || value || "—" };
    return (
        <span style={{
            padding: "3px 10px", borderRadius: 20, fontSize: 11,
            fontWeight: 700, background: meta.bg, color: meta.color,
            whiteSpace: "nowrap",
        }}>
            {meta.label}
        </span>
    );
};

// ── Component ─────────────────────────────────────────────────────────────────
const MyOrder = () => {
    const { url } = useContext(StoreContext);
    const [data,    setData]    = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState("");

    const fetchOrders = async () => {
        setLoading(true);
        setError("");
        try {
            // Read token directly from localStorage — same fix as verify.jsx
            // to avoid race condition where context token is still "" on mount
            const token = localStorage.getItem("token") || "";
            if (!token) {
                setError("Please log in to view your orders.");
                setLoading(false);
                return;
            }

            const response = await axios.get(
                `${url}/app/order/myorders`,
                { headers: { token } }
            );

            // Handle both response shapes: { orders: [] } and { data: [] }
            setData(response.data?.orders || response.data?.data || []);
        } catch (err) {
            console.error("fetchOrders error:", err);
            setError("Failed to load orders. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []); // run on mount — token read from localStorage inside

    // ── Render ────────────────────────────────────────────────────────────────
    if (loading) {
        return (
            <div className="my-orders">
                <h2>My Orders</h2>
                <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
                    <div style={{
                        width: 36, height: 36, margin: "0 auto 14px",
                        border: "4px solid #f3f3f3", borderTop: "4px solid tomato",
                        borderRadius: "50%", animation: "spin 1s linear infinite",
                    }} />
                    Loading your orders…
                    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-orders">
                <h2>My Orders</h2>
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <p style={{ color: "#991b1b", marginBottom: 12 }}>{error}</p>
                    <button onClick={fetchOrders} style={{
                        padding: "8px 20px", background: "tomato",
                        color: "#fff", border: "none", borderRadius: 6, cursor: "pointer",
                    }}>Retry</button>
                </div>
            </div>
        );
    }

    return (
        <div className="my-orders">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>My Orders</h2>
                <button onClick={fetchOrders} style={{
                    padding: "6px 14px", background: "none",
                    border: "1px solid #ddd", borderRadius: 6,
                    cursor: "pointer", fontSize: 13, color: "#555",
                }}>⟳ Refresh</button>
            </div>

            <div className="container">
                {data.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
                        <p style={{ fontSize: 16 }}>No orders yet.</p>
                    </div>
                ) : (
                    data.map((item, index) => (
                        <div key={item._id || index} className="my-orders-order">
                            <img src={assets.parcel_icon} alt="order" />

                            {/* Items list */}
                            <div>
                                <p style={{ fontWeight: 600, marginBottom: 3 }}>
                                    {Array.isArray(item?.items)
                                        ? item.items.map(i =>
                                            `${i.name}${(i.quantity || i.qty) > 1 ? ` ×${i.quantity || i.qty}` : ""}`
                                          ).join(", ")
                                        : "No items"}
                                </p>
                                <p style={{ fontSize: 12, color: "#aaa" }}>
                                    {item?.items?.length || 0} item{item?.items?.length !== 1 ? "s" : ""}
                                </p>
                            </div>

                            {/* Amount — use totalAmount (new model) with fallback to amount (old model) */}
                            <p style={{ fontWeight: 700, fontSize: 16 }}>
                                ₹{item?.totalAmount ?? item?.amount ?? item?.subtotal ?? 0}
                            </p>

                            {/* Order status — use orderStatus (new) with fallback to status (old) */}
                            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                <Badge
                                    map={ORDER_STATUS}
                                    value={item?.orderStatus || item?.status}
                                    fallback="Processing"
                                />
                                {/* Payment status — use paymentStatus (new) with fallback to payment boolean (old) */}
                                <Badge
                                    map={PAY_STATUS}
                                    value={
                                        item?.paymentStatus ||
                                        (item?.payment === true  ? "PAID"   :
                                         item?.payment === false ? "UNPAID" : "UNPAID")
                                    }
                                    fallback="Pending"
                                />
                            </div>

                            {/* Date */}
                            <p style={{ fontSize: 12, color: "#888" }}>
                                {item?.createdAt || item?.date
                                    ? new Date(item.createdAt || item.date).toLocaleDateString("en-IN", {
                                        day: "2-digit", month: "short", year: "numeric"
                                      })
                                    : "—"}
                            </p>

                            <button onClick={fetchOrders}>Track Order</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyOrder;