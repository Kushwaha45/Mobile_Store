import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function Dashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalRecords: 0,
        totalProfit: 0,
        totalLoss: 0,
    });
    const [categoryStats, setCategoryStats] = useState({});
    const [todaySales, setTodaySales] = useState([]);
    const [topProducts, setTopProducts] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            const productsRes = await axios.get(`${API}/api/products`);
            const recordsRes = await axios.get(`${API}/api/records`);

            const products = Array.isArray(productsRes.data) ? productsRes.data : [];
            const records = Array.isArray(recordsRes.data) ? recordsRes.data : [];

            // Calculate total stats
            const totalProfit = records.reduce((sum, r) => sum + (r.totalProfit || 0), 0);
            const totalLoss = records.reduce((sum, r) => sum + (r.totalLoss || 0), 0);

            setStats({
                totalProducts: products.length,
                totalRecords: records.length,
                totalProfit,
                totalLoss,
            });

            // Get today's sales
            const today = new Date().toISOString().split('T')[0];
            const todayRecords = records.filter(r => r.date === today);
            setTodaySales(todayRecords);

            // Calculate category-wise sales
            const categoryBreakdown = {};
            products.forEach(p => {
                if (!categoryBreakdown[p.category]) {
                    categoryBreakdown[p.category] = {
                        count: 0,
                        stock: 0,
                        value: 0
                    };
                }
                categoryBreakdown[p.category].count += 1;
                categoryBreakdown[p.category].stock += p.stock || 0;
                categoryBreakdown[p.category].value += (p.sellingPrice * p.stock) || 0;
            });
            setCategoryStats(categoryBreakdown);

            // Get low stock items
            const low = products.filter(p => p.stock < 5).sort((a, b) => a.stock - b.stock);
            setLowStockItems(low.slice(0, 5));

            // Get top products by stock value
            const top = products
                .sort((a, b) => (b.sellingPrice * b.stock) - (a.sellingPrice * a.stock))
                .slice(0, 5);
            setTopProducts(top);

        } catch (err) {
            console.error("Failed to fetch stats:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;

    const netAmount = stats.totalProfit - stats.totalLoss;

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📊 Business Dashboard</h1>

            {/* Main Stats */}
            <div style={styles.statsGrid}>
                <div style={{ ...styles.statCard, borderLeftColor: "#3b82f6" }}>
                    <h3>📦 Total Products</h3>
                    <p style={styles.statValue}>{stats.totalProducts}</p>
                </div>

                <div style={{ ...styles.statCard, borderLeftColor: "#10b981" }}>
                    <h3>📋 Sale Records</h3>
                    <p style={styles.statValue}>{stats.totalRecords}</p>
                </div>

                <div style={{ ...styles.statCard, borderLeftColor: "#10b981" }}>
                    <h3>✅ Total Profit</h3>
                    <p style={{ ...styles.statValue, color: "#10b981" }}>₹{stats.totalProfit.toFixed(2)}</p>
                </div>

                <div style={{ ...styles.statCard, borderLeftColor: "#ef4444" }}>
                    <h3>❌ Total Loss</h3>
                    <p style={{ ...styles.statValue, color: "#ef4444" }}>₹{stats.totalLoss.toFixed(2)}</p>
                </div>

                <div style={{ ...styles.statCard, borderLeftColor: "#f59e0b" }}>
                    <h3>💰 Net Amount</h3>
                    <p style={{ ...styles.statValue, color: netAmount > 0 ? "#10b981" : "#ef4444" }}>
                        ₹{netAmount.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Today's Sales */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>📈 Today's Sales</h2>
                {todaySales.length === 0 ? (
                    <p style={styles.noData}>No sales recorded today</p>
                ) : (
                    <div style={styles.todayStats}>
                        <p>📊 Total Transactions: <strong>{todaySales.length}</strong></p>
                        <p style={{ color: "#10b981" }}>✅ Today's Profit: <strong>₹{todaySales.reduce((s, r) => s + (r.totalProfit || 0), 0).toFixed(2)}</strong></p>
                        <p style={{ color: "#ef4444" }}>❌ Today's Loss: <strong>₹{todaySales.reduce((s, r) => s + (r.totalLoss || 0), 0).toFixed(2)}</strong></p>
                        <button onClick={() => navigate('/record-sale')} style={styles.actionBtn}>
                            💰 Record New Sale
                        </button>
                    </div>
                )}
            </div>

            {/* Category-wise Breakdown */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>🏷️ Category Breakdown</h2>
                <div style={styles.categoryGrid}>
                    {Object.entries(categoryStats).length === 0 ? (
                        <p style={styles.noData}>No products available</p>
                    ) : (
                        Object.entries(categoryStats).map(([category, data]) => (
                            <div key={category} style={styles.categoryCard}>
                                <h3>{category}</h3>
                                <p>📦 Items: <strong>{data.count}</strong></p>
                                <p>📍 Stock: <strong>{data.stock} units</strong></p>
                                <p>💵 Value: <strong>₹{data.value.toFixed(2)}</strong></p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Low Stock Items */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>⚠️ Low Stock Alert ({lowStockItems.length})</h2>
                {lowStockItems.length === 0 ? (
                    <p style={styles.noData}>✅ All products have sufficient stock</p>
                ) : (
                    <div style={styles.tableContainer}>
                        {lowStockItems.map(p => (
                            <div key={p._id} style={styles.tableRow}>
                                <div style={styles.tableCell}>{p.productName}</div>
                                <div style={styles.tableCell}>{p.category}</div>
                                <div style={{ ...styles.tableCell, color: "#ef4444", fontWeight: "600" }}>
                                    📦 {p.stock} units
                                </div>
                                <div style={styles.tableCell}>₹{p.sellingPrice}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Top Products by Value */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>⭐ Top Value Products</h2>
                <div style={styles.tableContainer}>
                    {topProducts.map(p => (
                        <div key={p._id} style={styles.tableRow}>
                            <div style={styles.tableCell}>{p.productName}</div>
                            <div style={styles.tableCell}>{p.category}</div>
                            <div style={styles.tableCell}>Stock: {p.stock}</div>
                            <div style={{ ...styles.tableCell, color: "#10b981", fontWeight: "600" }}>
                                💵 ₹{(p.sellingPrice * p.stock).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>⚡ Quick Actions</h2>
                <div style={styles.actionsGrid}>
                    <button onClick={() => navigate('/add-product')} style={styles.quickActionBtn}>
                        ➕ Add New Product
                    </button>
                    <button onClick={() => navigate('/record-sale')} style={styles.quickActionBtn}>
                        💰 Record Sale
                    </button>
                    <button onClick={() => navigate('/store')} style={styles.quickActionBtn}>
                        📦 View Store
                    </button>
                    <button onClick={() => navigate('/daily-records')} style={styles.quickActionBtn}>
                        📋 View Records
                    </button>
                </div>
            </div>
        </div>
    );
}


const styles = {
    container: {
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "40px 20px",
        minHeight: "90vh",
        backgroundColor: "#f8fafc",
    },
    title: {
        fontSize: "clamp(28px, 5vw, 36px)",
        fontWeight: "700",
        marginBottom: "30px",
        color: "#0f2027",
        textAlign: "center",
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginBottom: "40px",
    },
    statCard: {
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        borderLeft: "4px solid #3b82f6",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.25s ease",
    },
    statValue: {
        fontSize: "28px",
        fontWeight: "700",
        margin: "10px 0 0 0",
        color: "#0f2027",
    },
    section: {
        backgroundColor: "#fff",
        padding: "25px",
        borderRadius: "8px",
        marginBottom: "25px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    sectionTitle: {
        fontSize: "20px",
        fontWeight: "600",
        marginBottom: "20px",
        color: "#1e293b",
    },
    noData: {
        textAlign: "center",
        color: "#64748b",
        padding: "20px",
        backgroundColor: "#f1f5f9",
        borderRadius: "6px",
    },
    todayStats: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "15px",
        backgroundColor: "#f8fafc",
        borderRadius: "6px",
    },
    categoryGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "15px",
    },
    categoryCard: {
        backgroundColor: "#f8fafc",
        padding: "15px",
        borderRadius: "6px",
        border: "1px solid #e2e8f0",
        textAlign: "center",
    },
    tableContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    tableRow: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "15px",
        padding: "15px",
        backgroundColor: "#f8fafc",
        borderRadius: "6px",
        border: "1px solid #e2e8f0",
        alignItems: "center",
    },
    tableCell: {
        fontSize: "14px",
        color: "#475569",
    },
    actionsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "15px",
    },
    actionBtn: {
        padding: "10px 16px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        transition: "background 0.25s ease",
        marginTop: "10px",
        width: "100%",
    },
    quickActionBtn: {
        padding: "12px",
        backgroundColor: "#3b82f6",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "15px",
        transition: "all 0.25s ease",
    },
};
