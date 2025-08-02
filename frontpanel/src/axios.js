import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:5173', // Your backend port
  withCredentials: true,            // If using cookies/sessions
});

export default instance;
