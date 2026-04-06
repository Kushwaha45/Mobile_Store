import { useState } from "react";
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaTools,
    FaSimCard,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaWhatsapp,
    FaEnvelope
} from "react-icons/fa";
import mobileImg from "../assets/mobile.png";

export default function Footer() {
    const [hovered, setHovered] = useState(null);
    const [hoveredService, setHoveredService] = useState(null);

    const brandColors = {
        facebook: "#1877F2",
        instagram: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)",
        twitter: "#1DA1F2",
        whatsapp: "#25D366",
        email: "#EA4335",
    };

    const socialStyle = (name) => ({
        ...styles.socialIcon,
        background:
            hovered === name
                ? brandColors[name]
                : "rgba(255,255,255,0.15)",
        color: "#ffffff",
        transform: hovered === name ? "scale(1.15)" : "scale(1)",
        boxShadow:
            hovered === name
                ? "0 0 12px rgba(0,0,0,0.45)"
                : "none",
    });

    const serviceStyle = (name) => ({
        ...styles.adItem,
        background:
            hoveredService === name
                ? "linear-gradient(135deg, rgba(56,189,248,0.35), rgba(168,85,247,0.35))"
                : "rgba(255,255,255,0.12)",
        backdropFilter: "blur(6px)",
        transform:
            hoveredService === name
                ? "translateY(-6px) scale(1.05)"
                : "translateY(0) scale(1)",
        boxShadow:
            hoveredService === name
                ? "0 12px 30px rgba(56,189,248,0.45)"
                : "none",
        border:
            hoveredService === name
                ? "1px solid rgba(56,189,248,0.6)"
                : "1px solid rgba(255,255,255,0.18)",
    });

    return (
        <footer style={styles.footer}>
            <div style={styles.banner}>

                {/* LEFT – BRAND & SOCIALS */}
                <div style={styles.left}>
                    <img src={mobileImg} alt="Mobile" style={styles.mobileImg} />

                    <div>
                        <h2 style={styles.shopName}>Birgunj Mobile Zone</h2>
                        <p style={styles.tagline}>
                            Sales • Service • Accessories • Repair
                        </p>

                        <div style={styles.socials}>
                            {["facebook", "instagram", "twitter", "whatsapp", "email"].map((name, i) => {
                                const icons = {
                                    facebook: <FaFacebookF />,
                                    instagram: <FaInstagram />,
                                    twitter: <FaTwitter />,
                                    whatsapp: <FaWhatsapp />,
                                    email: <FaEnvelope />,
                                };

                                const links = {
                                    facebook: "https://facebook.com",
                                    instagram: "https://instagram.com",
                                    twitter: "https://twitter.com",
                                    whatsapp: "https://wa.me/977XXXXXXXX",
                                    email: "mailto:support@mobilestore.com",
                                };

                                return (
                                    <a
                                        key={i}
                                        href={links[name]}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={socialStyle(name)}
                                        onMouseEnter={() => setHovered(name)}
                                        onMouseLeave={() => setHovered(null)}
                                    >
                                        {icons[name]}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* CENTER – WE PROVIDE */}
                <div style={styles.center}>
                    <h3 style={styles.adTitle}>We Provide</h3>

                    <div style={styles.ads}>
                        <div
                            style={serviceStyle("sim")}
                            onMouseEnter={() => setHoveredService("sim")}
                            onMouseLeave={() => setHoveredService(null)}
                        >
                            <FaSimCard /> All SIM Recharge
                        </div>

                        <div
                            style={serviceStyle("phone")}
                            onMouseEnter={() => setHoveredService("phone")}
                            onMouseLeave={() => setHoveredService(null)}
                        >
                            📱 New Smartphones
                        </div>

                        <div
                            style={serviceStyle("accessories")}
                            onMouseEnter={() => setHoveredService("accessories")}
                            onMouseLeave={() => setHoveredService(null)}
                        >
                            🎧 Mobile Accessories
                        </div>

                        <div
                            style={serviceStyle("repair")}
                            onMouseEnter={() => setHoveredService("repair")}
                            onMouseLeave={() => setHoveredService(null)}
                        >
                            <FaTools /> Phone Repair
                        </div>
                    </div>
                </div>

                {/* RIGHT – CONTACT */}
                <div style={styles.right}>
                    <p style={styles.contact}>
                        <FaPhoneAlt /> +977-981-1114545
                    </p>
                    <p style={styles.contact}>
                        <FaMapMarkerAlt /> Birgunj, Nepal
                    </p>

                    <div style={styles.locationBox}>
                        📍 Address: PowerHouse Chowk, Birgunj
                    </div>
                </div>
            </div>

            {/* BOTTOM STRIP */}
            <div style={styles.bottom}>
                © {new Date().getFullYear()} Birgunj Mobile Zone • All Rights Reserved
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        marginTop: "40px",
        fontFamily: "sans-serif",
    },

    banner: {
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "25px",
        background:
            "linear-gradient(120deg, #ff9966, #ff5e62, #36d1dc, #5b86e5)",
        color: "#fff",
        borderRadius: "12px",
    },

    left: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flex: 1,
        minWidth: "220px",
    },

    mobileImg: {
        width: "70px",
        mixBlendMode: "multiply",
        borderRadius: 0,
    },

    shopName: {
        fontSize: "22px",
        fontWeight: "700",
    },

    tagline: {
        fontSize: "14px",
        opacity: 0.9,
    },

    socials: {
        display: "flex",
        gap: "10px",
        marginTop: "8px",
    },

    socialIcon: {
        width: "34px",
        height: "34px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "15px",
        transition: "all 0.25s ease",
        textDecoration: "none",
        cursor: "pointer",
    },

    center: {
        flex: 1,
        minWidth: "220px",
        textAlign: "center",
    },

    adTitle: {
        fontSize: "18px",
        marginBottom: "10px",
        fontWeight: "600",
    },

    ads: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "10px",
    },

    adItem: {
        padding: "10px 12px",
        borderRadius: "10px",
        fontSize: "14px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        justifyContent: "center",
        transition: "all 0.3s ease",
        color: "#ffffff",
    },

    right: {
        flex: 1,
        minWidth: "220px",
        textAlign: "right",
    },

    contact: {
        fontSize: "15px",
        marginBottom: "6px",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: "6px",

    },

    locationBox: {
        marginTop: "8px",
        background: "#fff",
        color: "#111",
        padding: "6px 10px",
        borderRadius: "20px",
        fontSize: "13px",
        display: "inline-block",
        fontWeight: "600",
    },

    bottom: {
        marginTop: "12px",
        textAlign: "center",
        fontSize: "16px",
        padding: "10px 12px",
        color: "#0e0e0e",
        fontWeight: "600",
        background:
            "linear-gradient(90deg, #0f2027, #38bdf8, #0f2027)",
        borderTop: "1px solid rgba(255,255,255,0.3)",
        boxShadow: "0 -2px 12px rgba(56,189,248,0.6)",
    },
};
