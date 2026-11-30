import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export const registerUser = async (userData) => {
    try {
        const response = await api.post("/auth/register", userData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};
export const loginUser = async (credentials) => {
    try {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchInternships = async () => {
    try {
        const response = await api.get("/internships");
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export default api;