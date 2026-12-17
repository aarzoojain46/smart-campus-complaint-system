import api from './api';

const data = (res) => res.data.data;

export const login = (form) => api.post('/auth/login', form).then(data);
export const register = (form) => api.post('/auth/register', form).then(data);
export const getMe = () => api.get('/auth/me').then(data);
export const updateProfile = (form) => api.patch('/auth/me', form).then(data);
