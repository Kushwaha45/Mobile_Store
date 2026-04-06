import { Link } from "react-router-dom";

export default function About() {
    return (
        <div>
            {/* PREMIUM ABOUT HEADER */}
            <section style={styles.aboutHeader}>
                <div style={styles.headerOverlay}></div>
                <div style={styles.headerContent}>
                    <h1 style={styles.headerTitle}>
                        Premium Mobile Retail Excellence
                    </h1>
                    <p style={styles.headerSubtitle}>
                        Discover the pinnacle of smartphone shopping experience
                    </p>
                    <div style={styles.headerDivider}></div>
                </div>
            </section>

            {/* PREMIUM ABOUT INTRO */}
            <section style={styles.aboutIntro}>
                <div style={styles.container}>
                    <div style={styles.introGrid}>
                        <div style={styles.introLeft}>
                            <h2 style={styles.introTitle}>Welcome to Premium Excellence</h2>
                            <p style={styles.introText}>
                                Mobile Store stands as India's premier destination for luxury smartphone retail. Since our inception, we've curated an exclusive collection of flagship devices from world-renowned brands, setting the gold standard for quality and service.
                            </p>
                            <p style={styles.introText}>
                                Our commitment to excellence extends beyond products—we deliver an unparalleled shopping experience backed by warranty support, expert consultation, and personalized service that sets us apart from conventional retailers.
                            </p>
                            <div style={styles.trustBadges}>
                                <div style={styles.badge}>🏆 Industry Leader</div>
                                <div style={styles.badge}>⭐ Certified Premium</div>
                                <div style={styles.badge}>✨ Award-Winning</div>
                            </div>
                        </div>
                        <div style={styles.introRight}>
                            <div style={styles.featureCard1}>
                                <div style={styles.cardIcon}>💎</div>
                                <h3>Luxury Selection</h3>
                                <p>Handpicked flagship models and exclusive releases</p>
                            </div>
                            <div style={styles.featureCard2}>
                                <div style={styles.cardIcon}>🎯</div>
                                <h3>Expert Curation</h3>
                                <p>Personally selected by our expert team</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PREMIUM VALUES */}
            <section style={styles.premiumValues}>
                <div style={styles.container}>
                    <h2 style={styles.sectionTitle}>Our Premium Promise</h2>
                    <div style={styles.valuesGrid}>
                        {[
                            {
                                icon: "✨",
                                title: "Authenticity Guarantee",
                                desc: "Every device undergoes rigorous verification. Sourced directly from manufacturers with certificates of authenticity.",
                            },
                            {
                                icon: "👑",
                                title: "VIP Treatment",
                                desc: "Dedicated customer managers, priority support, and exclusive early access to new launches.",
                            },
                            {
                                icon: "🛡️",
                                title: "Lifetime Assurance",
                                desc: "Comprehensive warranty, extended protection plans, and hassle-free claim processing.",
                            },
                            {
                                icon: "💰",
                                title: "Premium Pricing",
                                desc: "Best price guarantee with exclusive discounts and flexible payment options.",
                            },
                            {
                                icon: "🚀",
                                title: "Expert Consultation",
                                desc: "One-on-one guidance from certified technologists to find your perfect device.",
                            },
                            {
                                icon: "🌟",
                                title: "Concierge Service",
                                desc: "White-glove delivery, setup assistance, and ongoing technical support.",
                            },
                        ].map((value, index) => (
                            <div
                                key={index}
                                style={styles.valueCard}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background =
                                        "linear-gradient(135deg, #1a3a3a, #2a5a5a)";
                                    e.currentTarget.style.color = "#fff";
                                    e.currentTarget.style.transform = "translateY(-15px)";
                                    e.currentTarget.style.boxShadow =
                                        "0 25px 50px rgba(0, 0, 0, 0.3)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "#ffffff";
                                    e.currentTarget.style.color = "#111827";
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow =
                                        "0 15px 35px rgba(0, 0, 0, 0.12)";
                                }}
                            >
                                <div style={styles.valueIcon}>{value.icon}</div>
                                <h3 style={styles.valueTitle}>{value.title}</h3>
                                <p style={styles.valueDesc}>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MISSION & VISION PREMIUM */}
            <section style={styles.missionVisionSection}>
                <div style={styles.container}>
                    <div style={styles.mvGrid}>
                        <div style={styles.mvCard}>
                            <div style={styles.mvIcon}>🎯</div>
                            <h3 style={styles.mvTitle}>Our Mission</h3>
                            <p style={styles.mvText}>
                                To revolutionize the smartphone retail experience by providing genuine, premium products with unparalleled customer service and expert guidance, making luxury technology accessible to discerning customers.
                            </p>
                        </div>
                        <div style={styles.mvCard}>
                            <div style={styles.mvIcon}>👁️</div>
                            <h3 style={styles.mvTitle}>Our Vision</h3>
                            <p style={styles.mvText}>
                                To become the world's most trusted premium mobile retail destination, recognized for authenticity, innovation, and delivering exceptional experiences that exceed customer expectations.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* PREMIUM BRANDS */}
            <section style={styles.premiumBrands}>
                <div style={styles.container}>
                    <h2 style={styles.sectionTitle}>Exclusive Brand Portfolio</h2>
                    <p style={styles.brandsSubtitle}>
                        Authorized retailer of world's most prestigious mobile brands
                    </p>
                    <div style={styles.brandsShowcase}>
                        {["Apple", "Samsung", "OnePlus", "Google Pixel", "Xiaomi", "Realme", "POCO", "Motorola"].map(
                            (brand) => (
                                <div
                                    key={brand}
                                    style={styles.brandShowcase}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "scale(1.1) rotateY(10deg)";
                                        e.currentTarget.style.boxShadow =
                                            "0 20px 40px rgba(0, 0, 0, 0.2)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "scale(1) rotateY(0deg)";
                                        e.currentTarget.style.boxShadow =
                                            "0 10px 25px rgba(0, 0, 0, 0.1)";
                                    }}
                                >
                                    <div style={styles.brandText}>{brand}</div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* PREMIUM STATS */}
            <section style={styles.premiumStats}>
                <div style={styles.container}>
                    <div style={styles.statsGrid}>
                        {[
                            { number: "15+", label: "Years of Excellence", icon: "🏆" },
                            { number: "100K+", label: "Satisfied Customers", icon: "😊" },
                            { number: "100%", label: "Authenticity Guarantee", icon: "✅" },
                            { number: "24/7", label: "Premium Support", icon: "📱" },
                        ].map((stat, index) => (
                            <div key={index} style={styles.premiumStatCard}>
                                <div style={styles.premiumStatIcon}>{stat.icon}</div>
                                <div style={styles.premiumStatNumber}>{stat.number}</div>
                                <div style={styles.premiumStatLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL SECTION */}
            <section style={styles.testimonials}>
                <div style={styles.container}>
                    <h2 style={styles.sectionTitle}>Customer Excellence</h2>
                    <div style={styles.testimonialGrid}>
                        {[
                            {
                                quote: "The most premium shopping experience I've ever had. Genuine products, knowledgeable staff, and exceptional service.",
                                author: "Rajesh Kumar",
                            },
                            {
                                quote: "They go above and beyond. The warranty support is unmatched in the industry.",
                                author: "Priya Singh",
                            },
                            {
                                quote: "Finally found a place I can trust completely. Best mobile store in India!",
                                author: "Arjun Patel",
                            },
                        ].map((testimonial, index) => (
                            <div key={index} style={styles.testimonialCard}>
                                <div style={styles.stars}>⭐⭐⭐⭐⭐</div>
                                <p style={styles.testimonialText}>
                                    "{testimonial.quote}"
                                </p>
                                <p style={styles.testimonialAuthor}>
                                    — {testimonial.author}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PREMIUM CTA */}
            <section style={styles.premiumCTA}>
                <div style={styles.container}>
                    <div style={styles.ctaContent}>
                        <h2 style={styles.ctaTitle}>Experience Premium Excellence</h2>
                        <p style={styles.ctaDescription}>
                            Explore our exclusive collection of premium smartphones and join thousands of satisfied customers who trust Mobile Store for authentic, high-quality devices.
                        </p>
                        <div style={styles.ctaButtons}>
                            <Link
                                to="/store"
                                style={styles.primaryCtaButton}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background =
                                        "linear-gradient(135deg, #b91c1c, #dc2626)";
                                    e.currentTarget.style.transform = "scale(1.05)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background =
                                        "linear-gradient(135deg, #dc2626, #ef4444)";
                                    e.currentTarget.style.transform = "scale(1)";
                                }}
                            >
                                Explore Premium Collection
                            </Link>
                            <Link
                                to="/contact"
                                style={styles.secondaryCtaButton}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = "#f3f4f6";
                                    e.currentTarget.style.color = "#dc2626";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "#ffffff";
                                    e.currentTarget.style.color = "#111827";
                                }}
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

/* ================= PREMIUM STYLES ================= */

const styles = {
    aboutHeader: {
        position: "relative",
        background: "linear-gradient(135deg, #0f2027, #1a3a3a, #134e5e)",
        color: "#fff",
        padding: "120px 40px",
        textAlign: "center",
        minHeight: "450px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },

    headerOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "radial-gradient(circle at 50% 50%, rgba(201,162,39,0.1), transparent)",
        pointerEvents: "none",
    },

    headerContent: {
        position: "relative",
        zIndex: 1,
        maxWidth: "900px",
    },

    headerTitle: {
        fontSize: "clamp(32px, 7vw, 56px)",
        fontWeight: "800",
        marginBottom: "20px",
        letterSpacing: "-1px",
        lineHeight: "1.2",
    },

    headerSubtitle: {
        fontSize: "clamp(18px, 3vw, 24px)",
        fontWeight: "300",
        opacity: "0.9",
        marginBottom: "30px",
        letterSpacing: "0.5px",
    },

    headerDivider: {
        width: "80px",
        height: "4px",
        background: "linear-gradient(90deg, transparent, #c9a227, transparent)",
        margin: "0 auto",
    },

    aboutIntro: {
        padding: "80px 40px",
        backgroundColor: "#f9fafb",
        position: "relative",
    },

    container: {
        maxWidth: "1200px",
        margin: "0 auto",
    },

    introGrid: {
        display: "flex",
        gap: "60px",
        alignItems: "center",
        flexWrap: "wrap",
    },

    introLeft: {
        flex: 1,
        minWidth: "300px",
    },

    introRight: {
        flex: 1,
        minWidth: "300px",
        display: "flex",
        flexDirection: "column",
        gap: "25px",
    },

    introTitle: {
        fontSize: "clamp(28px, 5vw, 40px)",
        fontWeight: "700",
        marginBottom: "25px",
        color: "#0f2027",
        letterSpacing: "-0.5px",
    },

    introText: {
        fontSize: "clamp(15px, 2vw, 18px)",
        lineHeight: "1.9",
        color: "#4b5563",
        marginBottom: "22px",
    },

    trustBadges: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginTop: "30px",
    },

    badge: {
        background: "linear-gradient(135deg, #1a3a3a, #2a5a5a)",
        color: "#fff",
        padding: "10px 20px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600",
    },

    featureCard1: {
        background: "linear-gradient(135deg, #ffffff, #f0f9ff)",
        padding: "30px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        border: "1px solid rgba(201,162,39,0.2)",
    },

    featureCard2: {
        background: "linear-gradient(135deg, #f0f9ff, #e0e7ff)",
        padding: "30px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        border: "1px solid rgba(26,58,58,0.2)",
    },

    cardIcon: {
        fontSize: "42px",
        marginBottom: "15px",
    },

    premiumValues: {
        padding: "80px 40px",
        backgroundColor: "#ffffff",
    },

    sectionTitle: {
        fontSize: "clamp(28px, 5vw, 40px)",
        fontWeight: "800",
        textAlign: "center",
        marginBottom: "60px",
        color: "#0f2027",
        letterSpacing: "-0.5px",
    },

    valuesGrid: {
        display: "flex",
        gap: "30px",
        flexWrap: "wrap",
        justifyContent: "center",
    },

    valueCard: {
        backgroundColor: "#ffffff",
        padding: "35px 30px",
        borderRadius: "16px",
        width: "340px",
        textAlign: "center",
        transition: "all 0.4s cubic-bezier(0.23, 1, 0.320, 1)",
        cursor: "pointer",
        boxShadow: "0 15px 35px rgba(0, 0, 0, 0.12)",
        border: "1px solid #e5e7eb",
        position: "relative",
        overflow: "hidden",
    },

    valueIcon: {
        fontSize: "52px",
        marginBottom: "20px",
        display: "inline-block",
    },

    valueTitle: {
        fontSize: "clamp(18px, 2vw, 20px)",
        fontWeight: "700",
        marginBottom: "15px",
        color: "#0f2027",
    },

    valueDesc: {
        fontSize: "clamp(14px, 1.5vw, 16px)",
        color: "#6b7280",
        lineHeight: "1.7",
    },

    missionVisionSection: {
        padding: "80px 40px",
        background: "linear-gradient(135deg, #f9fafb, #f0f9ff)",
    },

    mvGrid: {
        display: "flex",
        gap: "40px",
        justifyContent: "center",
        flexWrap: "wrap",
    },

    mvCard: {
        backgroundColor: "#ffffff",
        padding: "50px 40px",
        borderRadius: "16px",
        maxWidth: "450px",
        textAlign: "center",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        border: "2px solid #e5e7eb",
    },

    mvIcon: {
        fontSize: "56px",
        marginBottom: "20px",
        display: "inline-block",
    },

    mvTitle: {
        fontSize: "clamp(22px, 3vw, 28px)",
        fontWeight: "700",
        marginBottom: "20px",
        color: "#0f2027",
    },

    mvText: {
        fontSize: "clamp(15px, 2vw, 17px)",
        lineHeight: "1.8",
        color: "#4b5563",
    },

    premiumBrands: {
        padding: "80px 40px",
        backgroundColor: "#ffffff",
    },

    brandsSubtitle: {
        fontSize: "clamp(15px, 2vw, 18px)",
        textAlign: "center",
        color: "#6b7280",
        marginBottom: "50px",
        fontStyle: "italic",
    },

    brandsShowcase: {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
    },

    brandShowcase: {
        background: "linear-gradient(135deg, #1a3a3a, #2a5a5a)",
        color: "#fff",
        padding: "20px 35px",
        borderRadius: "12px",
        fontWeight: "700",
        fontSize: "clamp(14px, 2vw, 16px)",
        transition: "all 0.4s ease",
        cursor: "pointer",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
        transform: "perspective(1000px)",
    },

    brandText: {
        letterSpacing: "0.5px",
    },

    premiumStats: {
        padding: "80px 40px",
        background: "linear-gradient(135deg, #0f2027, #1a3a3a)",
        color: "#fff",
    },

    statsGrid: {
        display: "flex",
        gap: "30px",
        justifyContent: "center",
        flexWrap: "wrap",
    },

    premiumStatCard: {
        textAlign: "center",
        minWidth: "240px",
        padding: "40px 30px",
        background: "rgba(255, 255, 255, 0.05)",
        borderRadius: "16px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
    },

    premiumStatIcon: {
        fontSize: "48px",
        marginBottom: "15px",
        display: "inline-block",
    },

    premiumStatNumber: {
        fontSize: "clamp(32px, 6vw, 48px)",
        fontWeight: "800",
        marginBottom: "10px",
        letterSpacing: "-1px",
    },

    premiumStatLabel: {
        fontSize: "clamp(14px, 2vw, 16px)",
        opacity: "0.9",
        fontWeight: "500",
    },

    testimonials: {
        padding: "80px 40px",
        backgroundColor: "#f9fafb",
    },

    testimonialGrid: {
        display: "flex",
        gap: "30px",
        justifyContent: "center",
        flexWrap: "wrap",
    },

    testimonialCard: {
        backgroundColor: "#ffffff",
        padding: "35px",
        borderRadius: "16px",
        maxWidth: "340px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        border: "1px solid #e5e7eb",
    },

    stars: {
        fontSize: "18px",
        marginBottom: "15px",
        letterSpacing: "4px",
    },

    testimonialText: {
        fontSize: "clamp(14px, 2vw, 16px)",
        lineHeight: "1.8",
        color: "#4b5563",
        marginBottom: "15px",
        fontStyle: "italic",
    },

    testimonialAuthor: {
        fontSize: "clamp(13px, 1.5vw, 15px)",
        fontWeight: "600",
        color: "#0f2027",
    },

    premiumCTA: {
        padding: "100px 40px",
        background: "linear-gradient(135deg, #0f2027, #134e5e, #1a3a3a)",
        color: "#fff",
        textAlign: "center",
    },

    ctaContent: {
        maxWidth: "700px",
        margin: "0 auto",
    },

    ctaTitle: {
        fontSize: "clamp(28px, 6vw, 48px)",
        fontWeight: "800",
        marginBottom: "20px",
        letterSpacing: "-1px",
    },

    ctaDescription: {
        fontSize: "clamp(15px, 2vw, 18px)",
        lineHeight: "1.8",
        marginBottom: "40px",
        opacity: "0.95",
    },

    ctaButtons: {
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
    },

    primaryCtaButton: {
        display: "inline-block",
        background: "linear-gradient(135deg, #dc2626, #ef4444)",
        color: "#fff",
        padding: "16px 45px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "700",
        fontSize: "clamp(14px, 2vw, 16px)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        boxShadow: "0 15px 35px rgba(220, 38, 38, 0.3)",
        letterSpacing: "0.5px",
    },

    secondaryCtaButton: {
        display: "inline-block",
        background: "#ffffff",
        color: "#111827",
        padding: "16px 45px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "700",
        fontSize: "clamp(14px, 2vw, 16px)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        border: "2px solid #ffffff",
        letterSpacing: "0.5px",
    },
};
