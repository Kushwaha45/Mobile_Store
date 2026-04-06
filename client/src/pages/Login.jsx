import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/backgroundImg.jpeg";

const API = import.meta.env.VITE_API_URL;

export default function Login() {
    const navigate = useNavigate();

    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (user) navigate("/");
    }, [navigate]);

    const submit = async (e) => {
        e.preventDefault();

        if (!data.email || !data.password) {
            setError("All fields are required");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const res = await axios.post(
                `${API}/api/auth/login`,
                data
            );

            localStorage.setItem("user", JSON.stringify(res.data));

            alert("Login successful");
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form style={styles.container} onSubmit={submit}>
                <h2 style={styles.title}>Login to Mobile Store</h2>

                {error && <p style={styles.error}>{error}</p>}

                <input
                    style={styles.input}
                    type="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={(e) =>
                        setData({ ...data, email: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    type="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={(e) =>
                        setData({ ...data, password: e.target.value })
                    }
                />

                <button style={styles.button} type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p style={styles.loginText}>
                    Don’t have an account?{" "}
                    <span
                        style={styles.loginLink}
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </span>
                </p>
            </form>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "rgba(0,0,0,0.45)",
        backgroundBlendMode: "overlay",
        padding: "20px",
    },

    container: {
        maxWidth: "350px",
        width: "100%",
        padding: "22px",
        borderRadius: "8px",
        background: "#fff",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    },

    title: {
        marginBottom: "15px",
    },

    input: {
        width: "100%",
        padding: "10px",
        marginBottom: "10px",
    },

    button: {
        width: "100%",
        padding: "10px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "600",
    },

    error: {
        color: "red",
        fontSize: "14px",
        marginBottom: "10px",
    },

    loginText: {
        marginTop: "14px",
        fontSize: "14px",
        color: "#374151",
    },

    loginLink: {
        color: "#16a34a",
        fontWeight: "600",
        cursor: "pointer",
        textDecoration: "underline",
    },
};
