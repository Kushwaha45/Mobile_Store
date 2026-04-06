import { Link } from "react-router-dom";
import "../styles/responsive.css";

// ✅ Image imports (Vite-safe)
import iphone15 from "../assets/iphone15.png";
import samsungS23 from "../assets/samsungS23.png";
import oneplus12 from "../assets/oneplus12.png";
import iphone14 from "../assets/iphone_cropped.png";
import pixel8 from "../assets/latestphone.png";

export default function Home() {
    return (
        <div>
            {/* HERO SECTION */}
            <section style={styles.hero}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>
                        Best Mobile Phones <br /> At Best Prices
                    </h1>

                    <p style={styles.heroText}>
                        Discover the latest smartphones, flagship models, and
                        exclusive deals from top brands.
                    </p>

                    <div style={styles.heroActions}>
                        <Link
                            to="/store"
                            style={styles.primaryBtn}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "#b91c1c";
                                e.currentTarget.style.color = "#ffffff";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "#ffffff";
                                e.currentTarget.style.color = "#0f2027";
                            }}
                        >
                            Explore Store
                        </Link>

                        <Link
                            to="/store"
                            style={styles.primaryBtn}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "#b91c1c";
                                e.currentTarget.style.color = "#ffffff";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "#ffffff";
                                e.currentTarget.style.color = "#0f2027";
                            }}
                        >
                            Browse Products
                        </Link>
                    </div>
                </div>

                {/* PHONE ICON */}
                <div
                    style={styles.heroImage}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform =
                            "rotateY(-25deg) rotateX(12deg) scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform =
                            "rotateY(-15deg) rotateX(8deg) scale(1)";
                    }}
                >
                    📱
                </div>
            </section>

            {/* FEATURES */}
            <section style={styles.features}>
                {[
                    {
                        title: "Latest Models",
                        desc: "Flagship & newly launched smartphones",
                    },
                    {
                        title: "Best Prices",
                        desc: "Competitive pricing with great offers",
                    },
                    {
                        title: "Trusted Store",
                        desc: "100% genuine products & warranty",
                    },
                    {
                        title: "Fast Delivery",
                        desc: "Quick shipping & hassle-free returns",
                    },
                ].map((item) => (
                    <div
                        key={item.title}
                        style={styles.featureCard}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#b91c1c";
                            e.currentTarget.style.color = "#ffffff";
                            e.currentTarget.style.transform = "translateY(-8px)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "#ffffff";
                            e.currentTarget.style.color = "#111827";
                            e.currentTarget.style.transform = "translateY(0)";
                        }}
                    >
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </div>
                ))}
            </section>

            {/* PRODUCTS */}
            <section style={styles.products}>
                <h2 style={styles.sectionTitle}>Featured Products</h2>

                <div style={styles.productGrid}>
                    {[
                        {
                            name: "iPhone 15",
                            price: "₹79,999",
                            img: iphone15,
                        },
                        {
                            name: "Samsung Galaxy S23",
                            price: "₹69,999",
                            img: samsungS23,
                        },
                        {
                            name: "OnePlus 12",
                            price: "₹59,999",
                            img: oneplus12,
                        },
                        {
                            name: "iPhone 14 Pro",
                            price: "₹74,999",
                            img: iphone14,
                        },
                        {
                            name: "Google Pixel 8",
                            price: "₹64,999",
                            img: pixel8,
                        },
                    ].map((item) => (
                        <div
                            key={item.name}
                            style={styles.productCard}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background =
                                    "linear-gradient(135deg, #0f2027, #c9a227)";
                                e.currentTarget.style.color = "#ffffff";
                                e.currentTarget.style.transform = "translateY(-10px)";
                                e.currentTarget.style.boxShadow =
                                    "0 15px 35px rgba(201,162,39,0.45)";
                                e.currentTarget.querySelector("img").style.transform =
                                    "scale(1.08)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "#ffffff";
                                e.currentTarget.style.color = "#111827";
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow =
                                    "0 10px 25px rgba(0,0,0,0.12)";
                                e.currentTarget.querySelector("img").style.transform =
                                    "scale(1)";
                            }}
                        >
                            <img
                                src={item.img}
                                alt={item.name}
                                style={styles.productImg}
                            />
                            <h4>{item.name}</h4>
                            <p style={styles.price}>{item.price}</p>
                            <Link to="/store" style={styles.buyBtn}>
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

/* ================= STYLES ================= */

const styles = {
    hero: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "60px 40px",
        background: "linear-gradient(135deg, #134e5e, #71b280)",
        color: "#fff",
        flexWrap: "wrap",
        gap: "30px",
        minHeight: "auto",
    },

    heroContent: {
        maxWidth: "520px",
        flex: 1,
    },

    heroTitle: {
        fontSize: "clamp(28px, 5vw, 42px)",
        fontWeight: "700",
        marginBottom: "15px",
        lineHeight: "1.3",
    },

    heroText: {
        fontSize: "clamp(16px, 3vw, 19px)",
        marginBottom: "26px",
        lineHeight: "1.5",
    },

    heroActions: {
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
    },

    primaryBtn: {
        backgroundColor: "#ffffff",
        color: "#0f2027",
        padding: "12px 28px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "600",
        transition: "all 0.3s ease",
        border: "2px solid transparent",
        cursor: "pointer",
    },

    heroImage: {
        fontSize: "clamp(80px, 15vw, 150px)",
        transform: "rotateY(-15deg) rotateX(8deg)",
        transition: "transform 0.6s ease",
        cursor: "pointer",
    },

    features: {
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        padding: "60px 40px",
        backgroundColor: "#f5f7fb",
        flexWrap: "wrap",
    },

    featureCard: {
        backgroundColor: "#ffffff",
        padding: "30px",
        width: "260px",
        textAlign: "center",
        borderRadius: "14px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        transition: "all 0.35s ease",
        cursor: "pointer",
        color: "#111827",
    },

    products: {
        padding: "70px 40px",
    },

    sectionTitle: {
        textAlign: "center",
        marginBottom: "50px",
        fontSize: "clamp(24px, 5vw, 32px)",
    },

    productGrid: {
        display: "flex",
        justifyContent: "center",
        gap: "35px",
        flexWrap: "wrap",
    },

    productCard: {
        backgroundColor: "#fff",
        padding: "25px",
        width: "260px",
        textAlign: "center",
        borderRadius: "14px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        transition: "all 0.35s ease",
        cursor: "pointer",
    },

    productImg: {
        width: "100%",
        height: "190px",
        objectFit: "contain",
        marginBottom: "15px",
        transition: "transform 0.35s ease",
    },

    price: {
        fontWeight: "600",
        margin: "8px 0",
        fontSize: "clamp(14px, 2vw, 16px)",
    },

    buyBtn: {
        display: "inline-block",
        marginTop: "12px",
        backgroundColor: "#203a43",
        color: "#fff",
        padding: "10px 22px",
        borderRadius: "6px",
        textDecoration: "none",
        fontSize: "clamp(13px, 2vw, 14px)",
        transition: "all 0.3s ease",
    },
};
