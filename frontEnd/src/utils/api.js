import axios from 'axios';

const api = axios.create({
    baseURL: 'https://69e070e6babf2be39ceb1168-api-capstone.myanatomy.in',
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;