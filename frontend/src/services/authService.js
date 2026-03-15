import api from './api';

const authService = {
    login: async (username, password) => {
        const response = await api.post('/auth/signin', { username, password });
        if (response.data) {
            localStorage.setItem('token', response.data);
        }
        return response.data;
    },
    register: async (userData) => {
        return await api.post('/auth/signup', userData);
    },
    logout: () => {
        localStorage.removeItem('token');
    },
};

export default authService;
