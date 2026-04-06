import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState({
        productName: "",
        category: "",
        buyingPrice: "",
        sellingPrice: "",
        stock: "",
        description: ""
    });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`${API}/api/products/${id}`);
                const p = res.data;
                setData({
                    productName: p.productName || "",
                    category: p.category || "",
                    buyingPrice: p.buyingPrice ?? "",
                    sellingPrice: p.sellingPrice ?? "",
                    stock: p.stock ?? "",
                    description: p.description || ""
                });
            } catch {
                setError("Product not found");
            } finally {
                setFetching(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    const submit = async (e) => {
        e.preventDefault();
        if (!data.productName || !data.category || data.buyingPrice === "" || data.sellingPrice === "" || data.stock === "") {
            setError("Please fill all required fields");
            return;
        }
        const buying = Number(data.buyingPrice);
        const selling = Number(data.sellingPrice);
        const stockQty = Number(data.stock);

        if (stockQty < 0) {
            setError("Stock cannot be negative");
            return;
        }

        try {
            setLoading(true);
            setError("");
            await axios.put(`${API}/api/products/${id}`, {
                productName: data.productName,
                category: data.category,
                buyingPrice: buying,
                sellingPrice: selling,
                minSellingPrice: buying,
                profitLoss: selling - buying,
                stock: stockQty,
                description: data.description
            });
            alert("Product updated successfully");
            navigate("/store");
        } catch {
            setError("Failed to update product");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <p style={{ textAlign: "center", padding: "40px" }}>⏳ Loading product...</p>;
    if (error && !data.productName) return <p style={{ textAlign: "center", color: "red", padding: "40px" }}>{error}</p>;

    return (
        <form style={styles.container} onSubmit={submit}>
            <h2 style={styles.title}>✏️ Edit Product</h2>
            {error && <p style={styles.error}>{error}</p>}
            <input
                style={styles.input}
                placeholder="Product Name"
                value={data.productName}
                onChange={(e) => setData({ ...data, productName: e.target.value })}
            />
            <select
                style={styles.input}
                value={data.category}
                onChange={(e) => setData({ ...data, category: e.target.value })}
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
                placeholder="Buying Price"
                value={data.buyingPrice}
                onChange={(e) => setData({ ...data, buyingPrice: e.target.value })}
            />
            <input
                style={styles.input}
                type="number"
                placeholder="Selling Price"
                value={data.sellingPrice}
                onChange={(e) => setData({ ...data, sellingPrice: e.target.value })}
            />

            <input
                style={styles.input}
                type="number"
                placeholder="Stock Quantity"
                value={data.stock}
                min="0"
                onChange={(e) => setData({ ...data, stock: e.target.value })}
            />

            <textarea
                style={styles.textarea}
                placeholder="Description"
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
            />
            <div style={styles.buttons}>
                <button type="button" style={styles.cancelBtn} onClick={() => navigate("/store")}>
                    Cancel
                </button>
                <button style={styles.button} type="submit" disabled={loading}>
                    {loading ? "⏳ Saving..." : "✅ Update Product"}
                </button>
            </div>
        </form>
    );
}

const styles = {
    container: {
        maxWidth: "500px",
        margin: "60px auto",
        padding: "30px",
        borderRadius: "10px",
        background: "#fff",
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    },
    title: {
        textAlign: "center",
        marginBottom: "25px",
        fontSize: "24px",
        fontWeight: "600"
    },
    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "2px solid #cbd5e1",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box"
    },
    textarea: {
        width: "100%",
        minHeight: "100px",
        padding: "12px",
        marginBottom: "15px",
        border: "2px solid #cbd5e1",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif"
    },
    buttons: {
        display: "flex",
        gap: "12px",
        marginTop: "20px"
    },
    button: {
        flex: 1,
        padding: "12px",
        backgroundColor: "#16a34a",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        borderRadius: "6px",
        fontSize: "16px",
        fontWeight: "600",
        transition: "all 0.25s ease"
    },
    cancelBtn: {
        flex: 1,
        padding: "12px",
        backgroundColor: "#6b7280",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        borderRadius: "6px",
        fontSize: "16px",
        fontWeight: "600",
        transition: "all 0.25s ease"
    },
    error: {
        color: "#dc2626",
        textAlign: "center",
        marginBottom: "15px",
        padding: "10px",
        backgroundColor: "#fee2e2",
        borderRadius: "6px"
    }
};
