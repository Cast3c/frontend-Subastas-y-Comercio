import axios from "axios";

const API_URL = "https://lightgray-shark-400282.hostingersite.com"

// Base de la conexion a la API
const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor de REQUEST
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
)

// Interceptor de RESPONSE
api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error.response?.status;

        if(status === 401){
            localStorage.removeItem("token");
            window.location.href = "/login";
        }

        if (status === 403) {
            console.error("No tiene permisos para realizar esta acciion ")
        }

        if(status === 500){
            console.error("Error interno del servidor")
        }
    }
)

export default api;