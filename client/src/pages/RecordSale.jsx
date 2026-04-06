import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { productService } from "../services/productService";

const API = import.meta.env.VITE_API_URL;

export default function RecordSale() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState("");
    const [quantity, setQuantity] = useState("");
    const [saleRecords, setSaleRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        fetchProducts();
        fetchTodaySales();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await productService.getAllProducts();
            // Filter products with stock > 0
            setProducts(data.filter(p => p.stock > 0));
        } catch (err) {
            console.error("Failed to fetch products:", err);
        }
    };

    const fetchTodaySales = async () => {
        try {
            const res = await axios.get(`${API}/api/records`);
            const todayRecords = Array.isArray(res.data) ? res.data : [];
            setSaleRecords(todayRecords.filter(r => r.date === date));
        } catch (err) {
            console.error("Failed to fetch sales:", err);
        }
    };

    const handleRecordSale = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!selectedProduct || !quantity || quantity <= 0) {
            setError("Please select a product and enter valid quantity");
            return;
        }

        const product = products.find(p => p._id === selectedProduct);
        if (!product) {
            setError("Product not found");
            return;
        }

        if (quantity > product.stock) {
            setError(`Only ${product.stock} units available in stock`);
            return;
        }

        try {
            setLoading(true);

            // Record the sale
            await axios.post(`${API}/api/records`, {
                date,
                products: [{
                    productId: product._id,
                    productName: product.productName,
                    quantity: Number(quantity),
                    unitPrice: product.sellingPrice,
                    totalPrice: product.sellingPrice * quantity,
                    profit: product.profitLoss * quantity
                }],
                totalProfit: product.profitLoss > 0 ? product.profitLoss * quantity : 0,
                totalLoss: product.profitLoss < 0 ? Math.abs(product.profitLoss) * quantity : 0,
                netAmount: product.profitLoss * quantity,
                totalItemsSold: quantity
            });

            // Update product stock
            await axios.put(`${API}/api/products/${product._id}`, {
                stock: product.stock - quantity
            });

            setSuccess(`✅ Sold ${quantity} unit(s) of ${product.productName}`);
            setSelectedProduct("");
            setQuantity("");
            fetchProducts();
            fetchTodaySales();

        } catch (err) {
            setError("Failed to record sale: " + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteSale = async (id) => {
        if (window.confirm("Delete this sale record?")) {
            try {
                await axios.delete(`${API}/api/records/${id}`);
                setSuccess("✅ Sale record deleted");
                fetchTodaySales();
            } catch {
                setError("Failed to delete record");
            }
        }
    };

    const todayProfit = saleRecords.reduce((sum, r) => sum + (r.totalProfit || 0), 0);
    const todayLoss = saleRecords.reduce((sum, r) => sum + (r.totalLoss || 0), 0);
    const todayNet = todayProfit - todayLoss;

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📊 Record Product Sale</h1>

            {error && <p style={styles.error}>⚠️ {error}</p>}
            {success && <p style={styles.success}>{success}</p>}

            {/* Sale Form */}
            <div style={styles.formSection}>
                <form onSubmit={handleRecordSale} style={styles.form}>
                    <h2 style={styles.formTitle}>Add Sale</h2>

                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={styles.input}
                    />

                    <select
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        style={styles.input}
                    >
                        <option value="">Select Product</option>
                        {products.map(p => (
                            <option key={p._id} value={p._id}>
                                {p.productName} - ₹{p.sellingPrice} (Stock: {p.stock})
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Quantity Sold"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        style={styles.input}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.button,
                            opacity: loading ? 0.6 : 1
                        }}
                    >
                        {loading ? "⏳ Recording..." : "✅ Record Sale"}
                    </button>
                </form>

                {/* Today's Summary */}
                <div style={styles.summaryBox}>
                    <h2 style={styles.summaryTitle}>Today's Summary ({date})</h2>
                    <div style={styles.summaryStats}>
                        <p>📈 Total Sales: <strong>{saleRecords.length}</strong></p>
                        <p style={{ color: "#16a34a" }}>✅ Total Profit: <strong>₹{todayProfit.toFixed(2)}</strong></p>
                        <p style={{ color: "#ef4444" }}>❌ Total Loss: <strong>₹{todayLoss.toFixed(2)}</strong></p>
                        <p style={{ color: "#2563eb", fontSize: "18px" }}>💰 Net: <strong>₹{todayNet.toFixed(2)}</strong></p>
                    </div>
                </div>
            </div>

            {/* Sales History */}
            <div style={styles.historySection}>
                <h2 style={styles.historyTitle}>📋 Today's Sales Records</h2>

                {saleRecords.length === 0 ? (
                    <p style={styles.noData}>No sales recorded today</p>
                ) : (
                    <div style={styles.recordsGrid}>
                        {saleRecords.map(record => (
                            <div key={record._id} style={styles.recordCard}>
                                <h3 style={styles.cardTitle}>
                                    {record.products?.length > 0 ? record.products[0].productName : "Sale Record"}
                                </h3>
                                {record.products?.map((p, idx) => (
                                    <div key={idx} style={styles.productDetail}>
                                        <p>Quantity: {p.quantity} units</p>
                                        <p>Unit Price: ₹{p.unitPrice?.toFixed(2) || 0}</p>
                                        <p>Total: ₹{p.totalPrice?.toFixed(2) || 0}</p>
                                        <p style={{ color: p.profit > 0 ? "#16a34a" : "#ef4444" }}>
                                            Profit: ₹{p.profit?.toFixed(2) || 0}
                                        </p>
                                    </div>
                                ))}
                                <button
                                    onClick={() => handleDeleteSale(record._id)}
                                    style={styles.deleteBtn}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Navigation */}
            <button
                onClick={() => navigate("/daily-records")}
                style={styles.backBtn}
            >
                ← Back to Daily Records
            </button>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
    },

    title: {
        fontSize: "clamp(28px, 5vw, 36px)",
        fontWeight: "700",
        marginBottom: "30px",
        textAlign: "center",
        color: "#0f2027",
    },

    error: {
        backgroundColor: "#fee2e2",
        color: "#dc2626",
        padding: "15px",
        borderRadius: "6px",
        marginBottom: "20px",
        fontSize: "15px",
    },

    success: {
        backgroundColor: "#dcfce7",
        color: "#16a34a",
        padding: "15px",
        borderRadius: "6px",
        marginBottom: "20px",
        fontSize: "15px",
    },

    formSection: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "40px",
    },

    form: {
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },

    formTitle: {
        fontSize: "20px",
        fontWeight: "600",
        marginBottom: "20px",
        color: "#1e293b",
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "2px solid #cbd5e1",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box",
        transition: "border 0.25s ease",
    },

    button: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#16a34a",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.25s ease",
    },

    summaryBox: {
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },

    summaryTitle: {
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "15px",
        color: "#1e293b",
    },

    summaryStats: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
    },

    historySection: {
        marginTop: "40px",
    },

    historyTitle: {
        fontSize: "22px",
        fontWeight: "600",
        marginBottom: "20px",
        color: "#1e293b",
    },

    noData: {
        textAlign: "center",
        color: "#64748b",
        padding: "30px",
        backgroundColor: "#f1f5f9",
        borderRadius: "6px",
    },

    recordsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
    },

    recordCard: {
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        border: "1px solid #e2e8f0",
    },

    cardTitle: {
        fontSize: "16px",
        fontWeight: "600",
        marginBottom: "15px",
        color: "#1e293b",
    },

    productDetail: {
        backgroundColor: "#f8fafc",
        padding: "12px",
        borderRadius: "4px",
        marginBottom: "12px",
        fontSize: "13px",
        color: "#475569",
    },

    deleteBtn: {
        width: "100%",
        padding: "10px",
        backgroundColor: "#ef4444",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600",
        transition: "background 0.25s ease",
    },

    backBtn: {
        marginTop: "30px",
        padding: "12px 24px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600",
    },
};
