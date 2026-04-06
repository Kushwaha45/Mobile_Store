import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const [search, setSearch] = useState("");
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user"))
    );
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav style={styles.nav}>
            {/* LOGO */}
            <h2 style={styles.logo}>
                📱 <span style={styles.logoText}>Birgunj Mobile Zone</span>
            </h2>

            <div style={styles.right}>
                {/* SEARCH */}
                <input
                    style={styles.search}
                    type="text"
                    placeholder="Search mobiles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* NAV LINKS */}
                <div style={styles.links}>
                    <Link style={styles.link} to="/">Home</Link>
                    <Link style={styles.link} to="/store">Store</Link>
                    <Link style={styles.link} to="/about">About</Link>
                    <Link style={styles.link} to="/contact">Contact</Link>

                    {user ? (
                        <>
                            <Link style={styles.adminLink} to="/dashboard">📊 Dashboard</Link>
                            <Link style={styles.adminLink} to="/add-product">➕ Add Product</Link>
                            <Link style={styles.adminLink} to="/record-sale">💰 Record Sale</Link>
                            <Link style={styles.adminLink} to="/daily-records">📋 Records</Link>
                            <span style={styles.user}>
                                👤 {user.name || user.email}
                            </span>
                            <button style={styles.logoutBtn} onClick={logout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link style={styles.link} to="/login">Login</Link>
                            <Link style={styles.link} to="/register">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 70px",
        background: "linear-gradient(135deg, #0f2027, #203a43)",
        color: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
    },
    logo: {
        margin: 0,
        fontSize: "28px",
        fontWeight: "800",
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    logoText: {
        letterSpacing: "1px",
        color: "#ffffff",
    },
    right: {
        display: "flex",
        alignItems: "center",
        gap: "28px",
    },
    search: {
        padding: "8px 14px",
        borderRadius: "20px",
        border: "1px solid rgba(255,255,255,0.25)",
        outline: "none",
        fontSize: "15px",
        background: "rgba(255,255,255,0.12)",
        color: "#ffffff",
        width: "200px",
    },
    links: {
        display: "flex",
        gap: "18px",
        alignItems: "center",
    },
    link: {
        color: "#e5e7eb",
        textDecoration: "none",
        fontSize: "16px",
        fontWeight: "500",
        cursor: "pointer",
    },
    adminLink: {
        color: "#fbbf24",
        textDecoration: "none",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        padding: "4px 8px",
        borderRadius: "4px",
        backgroundColor: "rgba(251, 191, 36, 0.1)",
    },
    user: {
        color: "#22c55e",
        fontWeight: "600",
        fontSize: "15px",
    },
    logoutBtn: {
        background: "#dc2626",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        padding: "6px 12px",
        cursor: "pointer",
        fontWeight: "600",
    },
};
