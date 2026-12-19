import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL || 'http://localhost:3333',timeout:9000,headers:{'Content-Type':'application/json'}});
api.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e.response?.data?.message || e.message || 'Ошибка соединения с сервером')));