export default function ProductCard({ product }) {
    const {
        productName,
        buyingPrice,
        sellingPrice,
        profitLoss,
        description,
        imageUrl
    } = product;

    return (
        <div style={styles.card}>
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={productName}
                    style={styles.image}
                />
            )}

            <h3>{productName}</h3>

            <p><strong>Buying Price:</strong> ₹{buyingPrice}</p>
            <p><strong>Selling Price:</strong> ₹{sellingPrice}</p>

            <p
                style={{
                    color: profitLoss >= 0 ? "green" : "red",
                    fontWeight: "bold"
                }}
            >
                {profitLoss >= 0 ? "Profit" : "Loss"}: ₹{profitLoss}
            </p>

            <p style={styles.desc}>{description}</p>
        </div>
    );
}

const styles = {
    card: {
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        width: "250px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },
    image: {
        width: "100%",
        height: "150px",
        objectFit: "cover",
        borderRadius: "6px",
        marginBottom: "10px"
    },
    desc: {
        fontSize: "14px",
        color: "#555"
    }
};
