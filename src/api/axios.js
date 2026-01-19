import axios from 'axios';

const api = axios.create({
    baseURL: 'https://study-hub-backend-gules.vercel.app/',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
