import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function DailyRecords() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [summaryStats, setSummaryStats] = useState({
        totalSales: 0,
        totalProfit: 0,
        totalLoss: 0,
        itemsSold: 0
    });

    useEffect(() => {
        fetchRecords();
    }, [selectedDate]);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API}/api/records`);
            const allRecords = Array.isArray(res.data) ? res.data : [];
            
            // Filter records by selected date
            const dateRecords = allRecords.filter(r => r.date === selectedDate);
            setRecords(dateRecords);

            // Calculate summary stats for the selected date
            const totalProfit = dateRecords.reduce((sum, r) => sum + (r.totalProfit || 0), 0);
            const totalLoss = dateRecords.reduce((sum, r) => sum + (r.totalLoss || 0), 0);
            const itemsSold = dateRecords.reduce((sum, r) => sum + (r.totalItemsSold || 0), 0);

            setSummaryStats({
                totalSales: dateRecords.length,
                totalProfit,
                totalLoss,
                itemsSold
            });
        } catch {
            setError("Failed to load daily records");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteRecord = async (id) => {
        if (window.confirm("Delete this sale record?")) {
            try {
                await axios.delete(`${API}/api/records/${id}`);
                setError("");
                fetchRecords();
            } catch {
                setError("Failed to delete record");
            }
        }
    };

    const netAmount = summaryStats.totalProfit - summaryStats.totalLoss;

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📋 Daily Sales Records</h1>

            {error && <p style={styles.error}>⚠️ {error}</p>}

            {/* Date Picker & Quick Actions */}
            <div style={styles.topBar}>
                <div style={styles.datePicker}>
                    <label style={styles.label}>Select Date:</label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        style={styles.dateInput}
                    />
                </div>

                <div style={styles.actions}>
                    <button
                        onClick={() => navigate('/record-sale')}
                        style={styles.recordBtn}
                    >
                        💰 Record New Sale
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        style={styles.dashboardBtn}
                    >
                        📊 Back to Dashboard
                    </button>
                </div>
            </div>

            {/* Daily Summary */}
            {!loading && (
                <div style={styles.summaryGrid}>
                    <div style={styles.summaryCard}>
                        <h3>📊 Total Transactions</h3>
                        <p style={styles.summaryValue}>{summaryStats.totalSales}</p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h3>📦 Items Sold</h3>
                        <p style={styles.summaryValue}>{summaryStats.itemsSold}</p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h3>✅ Total Profit</h3>
                        <p style={{ ...styles.summaryValue, color: "#16a34a" }}>
                            ₹{summaryStats.totalProfit.toFixed(2)}
                        </p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h3>❌ Total Loss</h3>
                        <p style={{ ...styles.summaryValue, color: "#ef4444" }}>
                            ₹{summaryStats.totalLoss.toFixed(2)}
                        </p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h3>💰 Net Amount</h3>
                        <p style={{ ...styles.summaryValue, color: netAmount > 0 ? "#16a34a" : "#ef4444" }}>
                            ₹{netAmount.toFixed(2)}
                        </p>
                    </div>
                </div>
            )}

            {loading && <p style={styles.info}>⏳ Loading records...</p>}

            {/* Sales Records */}
            <div style={styles.recordsSection}>
                <h2 style={styles.sectionTitle}>📜 Sales Transactions</h2>

                {!loading && records.length === 0 ? (
                    <p style={styles.noData}>
                        No sales recorded for {selectedDate}. <br />
                        <button
                            onClick={() => navigate('/record-sale')}
                            style={styles.recordLink}
                        >
                            Record your first sale
                        </button>
                    </p>
                ) : (
                    <div style={styles.recordsGrid}>
                        {records.map((record, idx) => (
                            <div key={record._id} style={styles.recordCard}>
                                <div style={styles.recordHeader}>
                                    <h3 style={styles.recordTitle}>
                                        Transaction #{idx + 1}
                                    </h3>
                                    <button
                                        onClick={() => handleDeleteRecord(record._id)}
                                        style={styles.deleteBtn}
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>

                                {/* Products in this transaction */}
                                {record.products && record.products.length > 0 ? (
                                    <div style={styles.productsContainer}>
                                        {record.products.map((product, pidx) => (
                                            <div key={pidx} style={styles.productItem}>
                                                <p style={styles.productName}>
                                                    <strong>{product.productName || 'Unknown Product'}</strong>
                                                </p>
                                                <div style={styles.productDetails}>
                                                    <span>📦 Qty: {product.quantity}</span>
                                                    <span>💵 Unit: ₹{(product.unitPrice || 0).toFixed(2)}</span>
                                                    <span>📊 Total: ₹{(product.totalPrice || 0).toFixed(2)}</span>
                                                </div>
                                                <p style={{
                                                    ...styles.profitLine,
                                                    color: (product.profit || 0) > 0 ? "#16a34a" : "#ef4444"
                                                }}>
                                                    {(product.profit || 0) > 0 ? "✅ Profit:" : "❌ Loss:"} ₹{Math.abs(product.profit || 0).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p style={styles.noProducts}>No product details available</p>
                                )}

                                {/* Transaction Summary */}
                                <div style={styles.transactionSummary}>
                                    <p>
                                        Total Items: <strong>{record.totalItemsSold || 0}</strong>
                                    </p>
                                    <p style={{ color: "#16a34a" }}>
                                        Profit: <strong>₹{(record.totalProfit || 0).toFixed(2)}</strong>
                                    </p>
                                    <p style={{ color: "#ef4444" }}>
                                        Loss: <strong>₹{(record.totalLoss || 0).toFixed(2)}</strong>
                                    </p>
                                    <p style={{ fontSize: "16px", fontWeight: "600", color: "#2563eb" }}>
                                        Net: ₹{((record.totalProfit || 0) - (record.totalLoss || 0)).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "1200px",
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
    error: {
        backgroundColor: "#fee2e2",
        color: "#dc2626",
        padding: "15px",
        borderRadius: "6px",
        marginBottom: "20px",
        fontSize: "14px",
    },
    info: {
        textAlign: "center",
        color: "#64748b",
        padding: "30px",
        backgroundColor: "#f1f5f9",
        borderRadius: "6px",
    },
    topBar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "30px",
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        flexWrap: "wrap",
    },
    datePicker: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
    },
    label: {
        fontWeight: "600",
        color: "#1e293b",
    },
    dateInput: {
        padding: "10px 15px",
        border: "2px solid #cbd5e1",
        borderRadius: "6px",
        fontSize: "14px",
        cursor: "pointer",
    },
    actions: {
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
    },
    recordBtn: {
        padding: "10px 16px",
        backgroundColor: "#16a34a",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px",
        transition: "background 0.25s ease",
    },
    dashboardBtn: {
        padding: "10px 16px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px",
        transition: "background 0.25s ease",
    },
    summaryGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "15px",
        marginBottom: "30px",
    },
    summaryCard: {
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        textAlign: "center",
        borderTop: "4px solid #3b82f6",
    },
    summaryValue: {
        fontSize: "24px",
        fontWeight: "700",
        margin: "10px 0 0 0",
        color: "#0f2027",
    },
    recordsSection: {
        marginTop: "30px",
    },
    sectionTitle: {
        fontSize: "22px",
        fontWeight: "600",
        marginBottom: "20px",
        color: "#1e293b",
    },
    noData: {
        textAlign: "center",
        color: "#64748b",
        padding: "40px",
        backgroundColor: "#f1f5f9",
        borderRadius: "8px",
        fontSize: "16px",
    },
    recordLink: {
        backgroundColor: "#16a34a",
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        marginTop: "10px",
    },
    recordsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
        gap: "20px",
    },
    recordCard: {
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        border: "1px solid #e2e8f0",
    },
    recordHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "15px",
    },
    recordTitle: {
        fontSize: "16px",
        fontWeight: "600",
        margin: 0,
        color: "#1e293b",
    },
    deleteBtn: {
        padding: "8px 12px",
        backgroundColor: "#ef4444",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "12px",
        fontWeight: "600",
        transition: "background 0.25s ease",
    },
    productsContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        marginBottom: "15px",
        paddingBottom: "15px",
        borderBottom: "1px solid #e2e8f0",
    },
    productItem: {
        backgroundColor: "#f8fafc",
        padding: "12px",
        borderRadius: "6px",
        border: "1px solid #cbd5e1",
    },
    productName: {
        margin: "0 0 8px 0",
        fontSize: "15px",
        color: "#1e293b",
    },
    productDetails: {
        display: "flex",
        gap: "10px",
        fontSize: "13px",
        color: "#475569",
        marginBottom: "8px",
        flexWrap: "wrap",
    },
    profitLine: {
        margin: "8px 0 0 0",
        fontSize: "14px",
        fontWeight: "600",
    },
    noProducts: {
        color: "#94a3b8",
        fontStyle: "italic",
        fontSize: "14px",
        margin: "10px 0",
    },
    transactionSummary: {
        backgroundColor: "#f1f5f9",
        padding: "12px",
        borderRadius: "6px",
        borderLeft: "4px solid #3b82f6",
        fontSize: "14px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
    },
};
