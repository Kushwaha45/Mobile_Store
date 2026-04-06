import axios from "axios";
import { useState } from "react";

const API = import.meta.env.VITE_API_URL;

export default function AddProduct() {
    const [data, setData] = useState({
        productName: "",
        category: "",
        buyingPrice: "",
        sellingPrice: "",
        stock: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // ✅ Frontend validation
        if (!data.productName?.trim()) {
            setError("Product name is required");
            return;
        }
        if (!data.category) {
            setError("Please select a category");
            return;
        }
        if (data.buyingPrice === "" || data.buyingPrice < 0) {
            setError("Buying price must be a positive number");
            return;
        }
        if (data.sellingPrice === "" || data.sellingPrice < 0) {
            setError("Selling price must be a positive number");
            return;
        }
        if (data.stock === "" || data.stock < 0) {
            setError("Stock quantity must be a non-negative number");
            return;
        }

        const buying = Number(data.buyingPrice);
        const selling = Number(data.sellingPrice);
        const stockQty = Number(data.stock);

        try {
            setLoading(true);

            console.log("📤 Sending product data:", {
                productName: data.productName,
                category: data.category,
                buyingPrice: buying,
                sellingPrice: selling,
                stock: stockQty,
                description: data.description
            });

            const response = await axios.post(`${API}/api/products`, {
                productName: data.productName.trim(),
                category: data.category,
                buyingPrice: buying,
                sellingPrice: selling,
                minSellingPrice: buying,
                profitLoss: selling - buying,
                stock: stockQty,
                description: data.description.trim()
            }, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            console.log("✅ Product added successfully:", response.data);
            setSuccess(`✅ Product "${data.productName}" added successfully!`);

            // Reset form
            setTimeout(() => {
                setData({
                    productName: "",
                    category: "",
                    buyingPrice: "",
                    sellingPrice: "",
                    stock: "",
                    description: ""
                });
                setSuccess("");
            }, 2000);

        } catch (err) {
            console.error("❌ Error adding product:", err);
            const errorMsg = err.response?.data?.message
                || err.message
                || "Failed to add product. Please try again.";
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form style={styles.container} onSubmit={submit}>
            <h2 style={styles.title}>📦 Add New Product</h2>

            {error && <p style={styles.error}>{error}</p>}
            {success && <p style={styles.success}>{success}</p>}

            <input
                style={styles.input}
                placeholder="Product Name"
                value={data.productName}
                onChange={(e) => setData({ ...data, productName: e.target.value })}
                disabled={loading}
            />

            <select
                style={styles.input}
                value={data.category}
                onChange={(e) => setData({ ...data, category: e.target.value })}
                disabled={loading}
            >
                <option value="">Select Category</option>
                <option value="Smartphones">📱 Smartphones</option>
                <option value="Chargers">🔌 Chargers</option>
                <option value="Earphones">🎧 Earphones</option>
                <option value="Earbuds">🎧 Earbuds</option>
                <option value="Accessories">🛍️ Accessories</option>
            </select>

            <input
                style={styles.input}
                type="number"
                placeholder="Buying Price (Cost)"
                value={data.buyingPrice}
                onChange={(e) => setData({ ...data, buyingPrice: e.target.value })}
                disabled={loading}
                step="0.01"
                min="0"
            />

            <input
                style={styles.input}
                type="number"
                placeholder="Selling Price"
                value={data.sellingPrice}
                onChange={(e) => setData({ ...data, sellingPrice: e.target.value })}
                disabled={loading}
                step="0.01"
                min="0"
            />

            <input
                style={styles.input}
                type="number"
                placeholder="Stock Quantity"
                value={data.stock}
                onChange={(e) => setData({ ...data, stock: e.target.value })}
                disabled={loading}
                min="0"
            />

            <textarea
                style={styles.textarea}
                placeholder="Description (optional)"
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                disabled={loading}
            />

            <button
                style={{
                    ...styles.button,
                    opacity: loading ? 0.6 : 1,
                    cursor: loading ? "not-allowed" : "pointer"
                }}
                disabled={loading}
            >
                {loading ? "⏳ Saving..." : "✅ Save Product"}
            </button>
        </form>
    );
}

const styles = {
    container: {
        maxWidth: "600px",
        margin: "40px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9"
    },
    title: {
        textAlign: "center",
        color: "#333",
        marginBottom: "20px"
    },
    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        fontSize: "14px",
        boxSizing: "border-box"
    },
    textarea: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        fontSize: "14px",
        boxSizing: "border-box",
        minHeight: "100px",
        fontFamily: "Arial, sans-serif"
    },
    button: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#4CAF50",
        color: "white",
        border: "none",
        borderRadius: "4px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "background-color 0.3s"
    },
    error: {
        color: "#d32f2f",
        backgroundColor: "#ffebee",
        padding: "12px",
        borderRadius: "4px",
        marginBottom: "15px",
        fontWeight: "500"
    },
    success: {
        color: "#388e3c",
        backgroundColor: "#e8f5e9",
        padding: "12px",
        borderRadius: "4px",
        marginBottom: "15px",
        fontWeight: "500"
    }
};
