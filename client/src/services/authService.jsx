import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const authService = {
    // Register new user
    register: async (userData) => {
        try {
            const res = await axios.post(`${API}/api/auth/register`, userData);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Registration failed";
        }
    },

    // Login user
    login: async (credentials) => {
        try {
            const res = await axios.post(`${API}/api/auth/login`, credentials);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Login failed";
        }
    },

    // Get logged-in user from localStorage
    getUser: () => {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    },

    // Logout user
    logout: () => {
        localStorage.removeItem("user");
    },

    // Check if user is logged in
    isAuthenticated: () => {
        return !!localStorage.getItem("user");
    },
};
