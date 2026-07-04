import axios from "axios";

const API = axios.create({
    baseURL: "https://chat-with-website-qaz0.onrender.com"
});

export default API;