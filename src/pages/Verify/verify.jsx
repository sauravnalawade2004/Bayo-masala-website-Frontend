import React, { useContext, useEffect, useState } from "react";
import "./verify.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { StoreContext } from "../../context/storecontext";
import axios from "axios";

const Verify = () => {
    const [searchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");

    const { url, clearCart } = useContext(StoreContext);
    const navigate = useNavigate();
    const [status, setStatus] = useState("verifying");

    useEffect(() => {
        const verifyPayment = async () => {
            if (!orderId) {
                navigate("/");
                return;
            }

            // ── KEY FIX ──────────────────────────────────────────────────────
            // Stripe does a FULL PAGE RELOAD when redirecting back to /verify.
            // StoreContext starts with token = useState("") and loads from
            // localStorage ASYNCHRONOUSLY — so by the time this useEffect fires,
            // context token is still "" even though localStorage has the value.
            //
            // Fix: read token directly from localStorage (synchronous).
            const token = localStorage.getItem("token") || "";

            if (!token) {
                console.warn("[Verify] No token — user not logged in");
                setStatus("failed");
                setTimeout(() => navigate("/cart"), 3000);
                return;
            }

            if (success === "false") {
                setStatus("failed");
                setTimeout(() => navigate("/cart"), 3000);
                return;
            }

            try {
                const response = await axios.post(
                    `${url}/app/order/verify`,
                    { success, orderId },
                    { headers: { token } }
                );

                if (response.data.success) {
                    await clearCart();
                    setStatus("success");
                    setTimeout(() => navigate("/myorders"), 1500);
                } else {
                    setStatus("failed");
                    setTimeout(() => navigate("/cart"), 3000);
                }
            } catch (error) {
                console.error("[Verify] error:", error.response?.data || error.message);
                setStatus("failed");
                setTimeout(() => navigate("/cart"), 3000);
            }
        };

        verifyPayment();
    }, []);

    if (status === "success") {
        return (
            <div style={centreStyle}>
                <div style={circle("#22c55e")}>✓</div>
                <h2 style={{ margin: "16px 0 8px", color: "#166534", fontSize: 22 }}>
                    Payment Successful!
                </h2>
                <p style={{ color: "#555", fontSize: 15 }}>
                    Your order has been placed. Redirecting to your orders…
                </p>
            </div>
        );
    }

    if (status === "failed") {
        return (
            <div style={centreStyle}>
                <div style={circle("#ef4444")}>✕</div>
                <h2 style={{ margin: "16px 0 8px", color: "#991b1b", fontSize: 22 }}>
                    Payment Failed
                </h2>
                <p style={{ color: "#555", fontSize: 15 }}>
                    Your payment was not completed. Redirecting back to your cart…
                </p>
            </div>
        );
    }

    return (
        <div style={centreStyle}>
            <div style={{
                width: 52, height: 52,
                border: "5px solid #f3f3f3",
                borderTop: "5px solid #ff6b35",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
            }} />
            <p style={{ fontSize: 17, color: "#555", marginTop: 16 }}>Verifying your payment…</p>
            <p style={{ fontSize: 13, color: "#aaa" }}>Please don't close this page</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
};

const centreStyle = {
    display: "flex", flexDirection: "column",
    justifyContent: "center", alignItems: "center",
    minHeight: "60vh", gap: 8, padding: 24, textAlign: "center",
};

const circle = (color) => ({
    width: 64, height: 64, borderRadius: "50%",
    background: color, color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 28, fontWeight: 700,
});

export default Verify;