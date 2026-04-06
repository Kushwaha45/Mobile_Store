import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const productService = {
    // Get all products
    getAllProducts: async () => {
        try {
            const res = await axios.get(`${API}/api/products`);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to fetch products";
        }
    },

    // Get product by ID
    getProductById: async (id) => {
        try {
            const res = await axios.get(`${API}/api/products/${id}`);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to fetch product";
        }
    },

    // Get products by category
    getProductsByCategory: async (category) => {
        try {
            const res = await axios.get(`${API}/api/products/search/category`, {
                params: { category },
            });
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to fetch products";
        }
    },

    // Search products by name and/or category
    searchProducts: async (query, category = "") => {
        try {
            const res = await axios.get(`${API}/api/products/search`, {
                params: { query, ...(category && { category }) },
            });
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to search products";
        }
    },

    // Add new product
    addProduct: async (productData) => {
        try {
            const res = await axios.post(`${API}/api/products`, productData);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to add product";
        }
    },

    // Update product
    updateProduct: async (id, productData) => {
        try {
            const res = await axios.put(`${API}/api/products/${id}`, productData);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to update product";
        }
    },

    // Delete product
    deleteProduct: async (id) => {
        try {
            const res = await axios.delete(`${API}/api/products/${id}`);
            return res.data;
        } catch (error) {
            throw error.response?.data?.message || "Failed to delete product";
        }
    },
};
