import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import bgImage from "../assets/backgroundImg.png";

export default function Store() {
    const [hovered, setHovered] = useState(null);
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const categories = ["Smartphones", "Chargers", "Earphones", "Earbuds", "Accessories"];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await productService.getAllProducts();
            setProducts(data);
            setError("");
        } catch (err) {
            setError("Failed to load products");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchQuery.trim() && !selectedCategory) {
            fetchProducts();
            return;
        }

        try {
            setLoading(true);
            const data = await productService.searchProducts(searchQuery, selectedCategory);
            setProducts(data);
            setError("");
        } catch (err) {
            setError("No products found");
            setProducts([]);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setSearchQuery("");
        setSelectedCategory("");
        fetchProducts();
    };

    return (
        <div style={styles.pageContainer}>
            {/* Header Section */}
            <div style={styles.headerSection}>
                <h1 style={styles.title}>📱 Product Store</h1>

                <div style={styles.btnGroup}>
                    <button
                        style={{
                            ...styles.addBtn,
                            ...(hovered === "add" && styles.addBtnHover),
                        }}
                        onMouseEnter={() => setHovered("add")}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => navigate("/add-product")}
                    >
                        ➕ Add Product
                    </button>

                    <button
                        style={{
                            ...styles.recordBtn,
                            ...(hovered === "record" && styles.recordBtnHover),
                        }}
                        onMouseEnter={() => setHovered("record")}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => navigate("/daily-records")}
                    >
                        📊 Daily Record
                    </button>
                </div>
            </div>

            {/* Search Section */}
            <div style={styles.searchSection}>
                <div style={styles.searchContainer}>
                    <input
                        type="text"
                        placeholder="Search products by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                        style={styles.searchInput}
                    />

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={styles.categoryFilter}
                    >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={handleSearch}
                        style={{
                            ...styles.searchBtn,
                            ...(hovered === "search" && styles.searchBtnHover),
                        }}
                        onMouseEnter={() => setHovered("search")}
                        onMouseLeave={() => setHovered(null)}
                    >
                        🔍 Search
                    </button>

                    <button
                        onClick={handleReset}
                        style={{
                            ...styles.resetBtn,
                            ...(hovered === "reset" && styles.resetBtnHover),
                        }}
                        onMouseEnter={() => setHovered("reset")}
                        onMouseLeave={() => setHovered(null)}
                    >
                        🔄 Reset
                    </button>
                </div>
            </div>

            {/* Products Grid */}
            <div style={styles.productsSection}>
                {loading && <p style={styles.loadingText}>⏳ Loading products...</p>}
                {error && <p style={styles.errorText}>⚠️ {error}</p>}
                {!loading && products.length === 0 && !error && (
                    <p style={styles.noProductsText}>No products found. Try different search criteria!</p>
                )}

                {!loading && products.length > 0 && (
                    <>
                        <p style={styles.resultCount}>Found {products.length} product(s)</p>
                        <div style={styles.productGrid}>
                            {products.map((product) => (
                                <div
                                    key={product._id}
                                    style={{
                                        ...styles.productCard,
                                        ...(product.stock < 5 && styles.lowStockCard),
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-8px)";
                                        e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.2)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                                    }}
                                >
                                    {product.stock < 5 && (
                                        <div style={styles.stockWarning}>⚠️ Low Stock!</div>
                                    )}
                                    <h3 style={styles.productName}>{product.productName}</h3>
                                    <p style={styles.category}>📁 {product.category}</p>

                                    {/* Stock Display */}
                                    <div style={styles.stockDisplay}>
                                        <span style={{
                                            ...styles.stockBadge,
                                            ...(product.stock < 5 ? styles.stockBadgeLow : styles.stockBadgeOk),
                                        }}>
                                            📦 Stock: {product.stock} units
                                        </span>
                                    </div>

                                    <div style={styles.priceContainer}>
                                        <span style={styles.buyingPrice}>
                                            Cost: ₹{product.buyingPrice.toFixed(2)}
                                        </span>
                                        <span style={styles.sellingPrice}>
                                            Sale: ₹{product.sellingPrice.toFixed(2)}
                                        </span>
                                    </div>
                                    <p style={styles.profit}>
                                        Profit: ₹{product.profitLoss.toFixed(2)}
                                    </p>
                                    {product.description && (
                                        <p style={styles.description}>{product.description}</p>
                                    )}
                                    <div style={styles.cardActions}>
                                        <button
                                            onClick={() => navigate(`/edit-product/${product._id}`)}
                                            style={styles.editBtn}
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button
                                            onClick={() => alert(`View details for ${product.productName}`)}
                                            style={styles.detailsBtn}
                                        >
                                            👁️ Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        paddingBottom: "40px",
    },

    headerSection: {
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
        backgroundBlendMode: "overlay",
        padding: "40px 20px",
        textAlign: "center",
    },

    title: {
        fontSize: "clamp(24px, 5vw, 36px)",
        fontWeight: "700",
        color: "#ffffff",
        marginBottom: "25px",
    },

    btnGroup: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
    },

    addBtn: {
        padding: "12px 26px",
        fontSize: "16px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#16a34a",
        color: "#fff",
        transition: "all 0.25s ease",
    },

    addBtnHover: {
        backgroundColor: "#15803d",
        transform: "translateY(-3px)",
        boxShadow: "0 8px 18px rgba(0,0,0,0.35)",
    },

    recordBtn: {
        padding: "12px 26px",
        fontSize: "16px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#2563eb",
        color: "#fff",
        transition: "all 0.25s ease",
    },

    recordBtnHover: {
        backgroundColor: "#1e40af",
        transform: "translateY(-3px)",
        boxShadow: "0 8px 18px rgba(0,0,0,0.35)",
    },

    searchSection: {
        padding: "30px 20px",
        backgroundColor: "#ffffff",
        borderBottom: "2px solid #e2e8f0",
    },

    searchContainer: {
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    },

    searchInput: {
        padding: "12px 16px",
        fontSize: "14px",
        borderRadius: "6px",
        border: "2px solid #cbd5e1",
        flex: "1 1 200px",
        minWidth: "150px",
        transition: "border 0.25s ease",
        outline: "none",
    },

    categoryFilter: {
        padding: "12px 16px",
        fontSize: "14px",
        borderRadius: "6px",
        border: "2px solid #cbd5e1",
        backgroundColor: "#ffffff",
        cursor: "pointer",
        minWidth: "150px",
        transition: "border 0.25s ease",
    },

    searchBtn: {
        padding: "12px 26px",
        fontSize: "14px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#3b82f6",
        color: "#fff",
        transition: "all 0.25s ease",
    },

    searchBtnHover: {
        backgroundColor: "#2563eb",
        transform: "translateY(-2px)",
        boxShadow: "0 6px 15px rgba(59, 130, 246, 0.4)",
    },

    resetBtn: {
        padding: "12px 26px",
        fontSize: "14px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "2px solid #cbd5e1",
        cursor: "pointer",
        backgroundColor: "#f1f5f9",
        color: "#334155",
        transition: "all 0.25s ease",
    },

    resetBtnHover: {
        backgroundColor: "#e2e8f0",
        transform: "translateY(-2px)",
        boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
    },

    productsSection: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
    },

    loadingText: {
        textAlign: "center",
        fontSize: "18px",
        color: "#64748b",
        padding: "40px",
    },

    errorText: {
        textAlign: "center",
        fontSize: "18px",
        color: "#dc2626",
        padding: "40px",
        backgroundColor: "#fee2e2",
        borderRadius: "6px",
    },

    noProductsText: {
        textAlign: "center",
        fontSize: "18px",
        color: "#64748b",
        padding: "40px",
        backgroundColor: "#f1f5f9",
        borderRadius: "6px",
    },

    resultCount: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#475569",
        marginBottom: "20px",
    },

    productGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
    },

    productCard: {
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        padding: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
    },

    productName: {
        fontSize: "18px",
        fontWeight: "700",
        color: "#1e293b",
        marginBottom: "8px",
    },

    category: {
        fontSize: "14px",
        color: "#64748b",
        marginBottom: "12px",
    },

    priceContainer: {
        display: "flex",
        gap: "15px",
        marginBottom: "12px",
        flexWrap: "wrap",
    },

    buyingPrice: {
        fontSize: "14px",
        color: "#ef4444",
        fontWeight: "600",
    },

    sellingPrice: {
        fontSize: "14px",
        color: "#16a34a",
        fontWeight: "600",
    },

    profit: {
        fontSize: "14px",
        color: "#2563eb",
        fontWeight: "600",
        marginBottom: "12px",
    },

    description: {
        fontSize: "13px",
        color: "#64748b",
        marginBottom: "16px",
        flex: "1",
    },

    cardActions: {
        display: "flex",
        gap: "10px",
        marginTop: "auto",
    },

    editBtn: {
        flex: "1",
        padding: "10px 16px",
        fontSize: "13px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#f59e0b",
        color: "#fff",
        transition: "all 0.25s ease",
    },

    detailsBtn: {
        flex: "1",
        padding: "10px 16px",
        fontSize: "13px",
        fontWeight: "600",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#8b5cf6",
        color: "#fff",
        transition: "all 0.25s ease",
    },

    lowStockCard: {
        borderLeft: "4px solid #ef4444",
        backgroundColor: "#fef2f2",
    },

    stockWarning: {
        backgroundColor: "#fee2e2",
        color: "#dc2626",
        padding: "8px 12px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: "600",
        marginBottom: "10px",
        textAlign: "center",
    },

    stockDisplay: {
        marginBottom: "12px",
        display: "flex",
        justifyContent: "center",
    },

    stockBadge: {
        padding: "8px 16px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600",
        display: "inline-block",
    },

    stockBadgeOk: {
        backgroundColor: "#d1fae5",
        color: "#065f46",
    },

    stockBadgeLow: {
        backgroundColor: "#fee2e2",
        color: "#991b1b",
    },
};
